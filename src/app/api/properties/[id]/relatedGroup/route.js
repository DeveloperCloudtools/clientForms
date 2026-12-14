import { NextResponse } from "next/server"; // Removendo NextRequest pois não está em uso
import prisma from "../../../../../../lib/prisma";
import axios from "axios";


export async function GET(req) {
    const id = parseInt(req.url.split("/")[5]);
    //console.log("ID: ",id);
    
    const url = process.env.URL;
    let group = null;

    try {
        const conn = await prisma.groupProperty.findFirst({
            where:{
                propertyID:id,
                active:true
            }
        })
        //console.log("Property Associated Group: ",group);
        if (conn!=null) {
            group = await axios.get(`${url}api/groups/${conn.groupID}`);
            group = group.data.group;
        }
        return new NextResponse(JSON.stringify({ group , conn }), { status: 200 });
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

