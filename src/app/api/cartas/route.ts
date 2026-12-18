import { NextResponse } from "next/server";
import { obtenerCartasRecientes } from "@/lib/santa";
//export const dynamic = "force-dynamic";

// Con cacheComponents: true en next.config.ts, Next.js 16 prohíbe `export const dynamic`
// y ejecuta los Route Handlers sin "use cache" de forma dinámica en cada solicitud.
export async function GET() {
  try {
    const cartas = await obtenerCartasRecientes(20);
    return NextResponse.json({ cartas }, { status: 200 });
  } catch (error) {
    console.error("Error al obtener las cartas recientes de Firestore:", error);
    return NextResponse.json(
      { error: "No se pudieron cargar las cartas recientes." },
      { status: 500 }
    );
  }
}
