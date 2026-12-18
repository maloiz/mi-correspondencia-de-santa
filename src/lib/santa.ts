import { FieldValue, Timestamp } from "@google-cloud/firestore";
import { GoogleGenAI } from "@google/genai";
import { getFirestoreClient } from "@/lib/firestore";

export interface CartaInput {
  nombre: string;
  ciudad: string;
  carta: string;
}

export interface CartaResumen {
  id: string;
  nombre: string;
  ciudad: string;
  respuesta: string;
  createdAt: string;
}

export interface CartaRecord extends CartaResumen {
  carta: string;
}

export const MAX_CARTA_LENGTH = 500;
const COLECCION_CARTAS = "cartas";
const MODELO_POR_DEFECTO = "gemini-4-hydrogen";

const SYSTEM_INSTRUCTION_SANTA = [
  "Eres Santa Claus.",
  "Responde con un tono gruñón, ingenioso y gracioso.",
  "Responde siempre en el mismo idioma en que esté escrita la carta del usuario.",
  "Tu respuesta debe tener como máximo 3 párrafos.",
  "Agradece la carta a regañadientes, menciona al remitente y su ciudad, e incluye alguna referencia divertida a los elfos, a Rodolfo o al trineo.",
  "No uses formato Markdown ni encabezados; escribe únicamente el cuerpo de la carta.",
].join(" ");

type PlantillaRespuesta = (datos: CartaInput) => string;

const PLANTILLAS_SANTA: PlantillaRespuesta[] = [
  ({ nombre, ciudad }) =>
    `¡Agh, otra carta! Mira, ${nombre}, te agradezco que escribas desde ${ciudad}, de verdad, pero justo me pillas intentando dormir una siesta después de lidiar con trescientos elfos hiperactivos por exceso de azúcar. Ya te apunté en la lista, aunque Rodolfo sigue quejándose de que ${ciudad} queda lejísimos. En fin... ¡nos vemos en Nochebuena si el trineo arranca!`,

  ({ nombre, ciudad }) =>
    `Bueno, ${nombre}, gracias por tu carta desde ${ciudad}. Y digo "gracias" entre dientes porque los elfos la usaron para interrumpir mi único café tranquilo del día. El trineo ya hace un ruido sospechoso en el patín izquierdo y Rodolfo dice que no piensa volar con niebla hacia ${ciudad} sin doble ración de zanahorias. Aun así, ahí pasaré. ¡No me despiertes cuando baje por la chimenea!`,

  ({ nombre, ciudad }) =>
    `¡Ho, ho... buf! ¿Otra petición más desde ${ciudad}, ${nombre}? Te doy las gracias por escribir, aunque sea más trabajo para mi espalda. Los elfos están en huelga de brillantina y Rodolfo insiste en ponerse bufanda porque dice que hace frío hasta en ${ciudad}. Igual ya metí tu nota al saco, así que deja galletas decentes y nada de pasas, por favor.`,

  ({ nombre, ciudad }) =>
    `Escúchame bien, ${nombre} de ${ciudad}: agradezco tu carta, pero si vuelvo a escuchar un villancico en el taller voy a jubilar el trineo antes de diciembre. Los elfos perdieron las llaves de la bodega y Rodolfo se comió el mapa donde estaba marcada ${ciudad}. Por suerte tengo buena memoria... casi siempre. ¡Pórtate bien y no hagas ruido!`,

  ({ nombre, ciudad }) =>
    `¡Sí, sí, ya leí tu carta, ${nombre}! Muchas gracias por acordarte de mí desde ${ciudad}, aunque aquí en el Polo Norte estamos a dos grados de congelarnos las barbas. Entre los elfos que envuelven todo al revés y el trineo que necesita cambio de herraduras, voy con el tiempo justo. Pasaré por ${ciudad}, pero si no hay leche tibia me llevo hasta los adornos.`,
];

function generarRespuestaRespaldo({ nombre, ciudad, carta }: CartaInput): string {
  const indice = Math.floor(Math.random() * PLANTILLAS_SANTA.length);
  return PLANTILLAS_SANTA[indice]({ nombre, ciudad, carta });
}

/**
 * Genera la respuesta de Santa usando Gemini en Vertex AI (@google/genai)
 * autenticado mediante ADC / cuenta de servicio, con respaldo a plantillas locales.
 */
export async function generarRespuesta({
  nombre,
  ciudad,
  carta,
}: CartaInput): Promise<string> {
  const project = process.env.GOOGLE_CLOUD_PROJECT?.trim();
  const location = process.env.GOOGLE_CLOUD_LOCATION?.trim() || "us-central1";
  const model = process.env.GEMINI_MODEL?.trim() || MODELO_POR_DEFECTO;

  if (!project) {
    return generarRespuestaRespaldo({ nombre, ciudad, carta });
  }

  try {
    const ai = new GoogleGenAI({
      vertexai: true,
      project,
      location,
    });

    const response = await ai.models.generateContent({
      model,
      contents: `Remitente: ${nombre}\nCiudad: ${ciudad}\nCarta:\n${carta}`,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION_SANTA,
        temperature: 0.85,
      },
    });

    const texto = response.text?.trim();
    if (texto) {
      return texto;
    }
  } catch (error) {
    console.warn(
      "No se pudo generar la respuesta con Vertex AI; usando plantilla de respaldo.",
      error
    );
  }

  return generarRespuestaRespaldo({ nombre, ciudad, carta });
}

function serializarFecha(valor: unknown): string {
  if (valor instanceof Timestamp) {
    return valor.toDate().toISOString();
  }
  if (valor instanceof Date) {
    return valor.toISOString();
  }
  if (typeof valor === "string") {
    return valor;
  }
  return new Date().toISOString();
}

export async function guardarCarta(input: CartaInput): Promise<CartaRecord> {
  const respuesta = await generarRespuesta(input);
  let id: string = crypto.randomUUID();
  const createdAt = new Date().toISOString();

  try {
    const db = getFirestoreClient();
    const docRef = await db.collection(COLECCION_CARTAS).add({
      nombre: input.nombre,
      ciudad: input.ciudad,
      carta: input.carta,
      respuesta,
      createdAt: FieldValue.serverTimestamp(),
    });
    id = docRef.id;
  } catch (error) {
    console.error("Error al guardar la carta en Firestore:", error);
  }

  return {
    id,
    nombre: input.nombre,
    ciudad: input.ciudad,
    carta: input.carta,
    respuesta,
    createdAt,
  };
}

export async function obtenerCartasRecientes(
  limite = 20
): Promise<CartaResumen[]> {
  const db = getFirestoreClient();
  const snapshot = await db
    .collection(COLECCION_CARTAS)
    .orderBy("createdAt", "desc")
    .limit(limite)
    .select("nombre", "ciudad", "respuesta", "createdAt")
    .get();

  return snapshot.docs.map((doc) => {
    const data = doc.data();
    return {
      id: doc.id,
      nombre: typeof data.nombre === "string" ? data.nombre : "",
      ciudad: typeof data.ciudad === "string" ? data.ciudad : "",
      respuesta: typeof data.respuesta === "string" ? data.respuesta : "",
      createdAt: serializarFecha(data.createdAt),
    };
  });
}
