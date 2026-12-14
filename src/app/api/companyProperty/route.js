import { NextResponse } from "next/server"; // Removendo NextRequest pois não está em uso
import prisma from "../../../../lib/prisma";
import axios from "axios";

const url = process.env.URL;

export async function POST(req) {
    const body = await req.json();
    //console.log("Company Body: ",body);
    const propertyID = body.propertyID;
    const selectedCompanyKey = body.selectedCompanyKey;
    const active = body.active;
    const status = body.status;
    // console.log("Company Body: ",body);
    // console.log("Company Prop ID: ",propertyID);
    //console.log("Company ID: ",selectedCompanyKey);
    // console.log("Company Active: ",active);
    // console.log("Company Status: ",status);

    // then create new conn
    try {
        const newCompanyPropertyConn = await prisma.companyProperty.create({
                data:
                {
                    company:{
                        connect: { id:selectedCompanyKey },
                    },
                    property:{
                        connect: { id:propertyID },
                    },
                    active:active,
                    status:status,
                }
            });

        // dont forget to add this
        // also PLEASE read the errors
        return new NextResponse(JSON.stringify({ newCompanyPropertyConn }), { status: 200 });
    } catch (error) {
        console.error("Erro ao introduzir registro:", error);
    } finally {
        await prisma.$disconnect(); // Desconexão do Prisma
    }
}

export async function GET(req) {
    const url = req.url;
    const params=url.split("?")[1];
    const usp = new URLSearchParams(params);
    let propertyID =parseInt(usp.get("propertyID")); // null
    try {
        const response = await prisma.companyProperty.findFirst({
            where:{
                active:true,
                propertyID:propertyID,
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
    console.log("Body: ",body);
    const id = body.id;
    delete body.id;
    body['updatedAt'] = new Date();
    console.log("ID: ",id);
    console.log("Body: ",body);

    try {
        const updateConn = await prisma.companyProperty.update({
            where: {
                id: id,
            },
            data:body,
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