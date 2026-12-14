import { NextResponse } from "next/server"; // Removendo NextRequest pois não está em uso
import prisma from "../../../../../lib/prisma";
import axios from "axios";

const url = process.env.URL;

export async function GET(req) {
    const id = parseInt(req.url.split("/").pop());
    try {
        const property = await prisma.property.findUnique({
            where:{
                id:id
            },
            include:{
                groupProperties:{
                    where:{
                        active:true
                    }
                },
                companyProperties:{
                    where:{
                        active:true
                    }
                },
            }
        })
        //console.log("Property: ",property);
        
        return new NextResponse(JSON.stringify({ property }), { status: 200 });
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
    const property = body.obj;
    //console.log("property: ", property);

    if (Object.hasOwn(property, "groupProperties")) {
        delete property.groupProperties;
    }
    if (Object.hasOwn(property, "companyProperties")) {
        delete property.companyProperties;
    }

    try {
        const updateProperty = await prisma.property.update({
            where: {
                id: property.id
            },
            data: property,
        });
        // dont forget to add this
        // also PLEASE read the errors
        return new NextResponse(JSON.stringify({ updateProperty }), { status: 200 });
    } catch (error) {
        console.error("Erro ao introduzir registro:", error);
    } finally {
        await prisma.$disconnect(); // Desconexão do Prisma
    }
}