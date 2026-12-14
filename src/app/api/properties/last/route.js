import { NextResponse } from "next/server"; // Removendo NextRequest pois não está em uso
import prisma from "../../../../../lib/prisma";

export async function GET() {
    try {
        const latest = await prisma.property.findMany({
            select:{
                id:true,
                name:true
            },
            orderBy: {
                id: 'desc',
            },
            take: 1,
        })
        
        return new NextResponse(JSON.stringify({ latest }), { status: 200 });
    } catch (error) {
        console.error("Erro ao buscar registros:", error);
        return new NextResponse(
            JSON.stringify({ error: "Failed to fetch records" }),
            { status: 500 }
        );
    } finally {
        await prisma.$disconnect(); // Desconexão do Prisma
    }
}
