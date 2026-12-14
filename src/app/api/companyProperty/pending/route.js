import { NextResponse } from "next/server"; // Removendo NextRequest pois não está em uso
import prisma from "../../../../../lib/prisma";
import axios from "axios";

export async function GET(req) {
    const url = req.url;
    const params=url.split("?")[1];
    const usp = new URLSearchParams(params);
    let propertyID =parseInt(usp.get("propertyID")); // null
    
    
    try {
        const response = await prisma.companyProperty.findMany({
            where:{
                status:'PENDING',
                propertyID:propertyID,
            },
            include:{
                company:{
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