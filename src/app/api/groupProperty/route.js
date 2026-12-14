import { NextResponse } from "next/server"; // Removendo NextRequest pois não está em uso
import prisma from "../../../../lib/prisma";
import axios from "axios";

const url = process.env.URL;

export async function POST(req) {
    const body = await req.json();
    const propertyID = body.propertyID;
    const selectedGroupKey = body.groupID;
    const active = body.active;
    const status = body.status;
    console.log("Group Body: ",body);
    console.log("Group Prop ID: ",propertyID);
    console.log("Group Group ID: ",selectedGroupKey);
    console.log("Group Active: ",active);
    console.log("Group Status: ",status);

    try {
        const newGroupPropertyConn = await prisma.groupProperty.create({
                data:
                {
                    group:{
                        connect: { id:selectedGroupKey },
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
        return new NextResponse(JSON.stringify({ newGroupPropertyConn }), { status: 200 });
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
        const response = await prisma.groupProperty.findFirst({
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
    // body in most scenarios: 
    // active:false - could be true
    // status: PENDING or DELETED or APPROVED or DENIED
    //console.log("Body: ",body);
    const id = body.id;
    delete body.id;
    body['updatedAt'] = new Date();
    //console.log("Body: ",body);

    try {
        const updateConn = await prisma.groupProperty.update({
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