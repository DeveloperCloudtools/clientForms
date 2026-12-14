import { NextResponse } from "next/server"; // Removendo NextRequest pois não está em uso
import prisma from "../../../../../../lib/prisma";
import axios from "axios";


export async function GET(req) {
    // property ID
    const id = parseInt(req.url.split("/")[5]);
    //console.log("ID: ",id);
    
    const url = process.env.URL;
    let company = null;

    try {
        const conn = await prisma.companyProperty.findFirst({
            where:{
                propertyID:id,
                active:true
            }
        })
        //console.log("Property Associated Company: ",propertyAssociatedCompany);
        if (conn!=null) {
            company = await axios.get(`${url}api/companies/${conn.companyID}`);
            company = company.data.company;
        }
        return new NextResponse(JSON.stringify({ company, conn }), { status: 200 });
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

