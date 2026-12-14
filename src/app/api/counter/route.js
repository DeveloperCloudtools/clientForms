import { NextResponse } from "next/server"; // Removendo NextRequest pois não está em uso
import prisma from "../../../../lib/prisma";

export async function GET(req) {
    const url = req.url;
    //console.log("URL: ",url);
    const params=url.split("?")[1];
    //console.log("Params: ",params);
    const usp = new URLSearchParams(params);
    //console.log("USP: ",usp);
    const counterName = usp.get('counterName');
    //console.log("Counter Name: ",counterName);
    
    try {
        const response = await prisma.counter.findMany({
            select:{
                name:true,
                count:true
            },
            where:{
                ...(counterName==null ? {}
                : {name:counterName})
            }
        });
        return new NextResponse(JSON.stringify({ response }), { status: 200 });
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