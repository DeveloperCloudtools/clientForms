import { NextResponse } from "next/server"; // Removendo NextRequest pois não está em uso
import prisma from "../../../../../lib/prisma";
import axios from "axios";

export async function GET(req) {
    const url = req.url;
    const params=url.split("?")[1];
    const usp = new URLSearchParams(params);
    let propertyID =parseInt(usp.get("propertyID")); // null
    
    
    try {
        const response = await prisma.groupProperty.findMany({
            where:{
                status:'PENDING',
                propertyID:propertyID,
            },
            include:{
                group:{
                    select:{
                        id:true,
                        name:true,
                    }
                }
            },
        });
        //console.log("Response: ", response);
        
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

export async function PATCH(req) {
    const body = await req.json();
    //console.log("Body: ",body);
    const id = body.id;
    const status = body.status;
    
    try {
        const updateConn = await prisma.groupProperty.update({
            where: {
                id: id,
            },
            data: {
                status:status,
                updatedAt:new Date(),
            },
        });
        
        //console.log("Conn: ",updateConn);
        // dont forget to add this
        // also PLEASE read the errors
        return new NextResponse(JSON.stringify({ updateConn }), { status: 200 });
    } catch (error) {
        console.error("Erro ao introduzir registro:", error);
    } finally {
        await prisma.$disconnect(); // Desconexão do Prisma
    }
}