import { NextResponse } from "next/server"; // Removendo NextRequest pois não está em uso
import prisma from "../../../../lib/prisma";

export async function POST(req) {
    const body = await req.json();

    if (!Object.hasOwn(body, "active")) {
        body['active'] = false;
    }
    
    try {
        const transaction = prisma.$transaction(async (tx) => {
            const group = await prisma.group.create({
                data:
                {
                    name:body.name,
                    brand:body.brand,
                    address:body.address,
                    country:body.country,
                    locality:body.locality,
                    postalCode:body.postalCode,
                    email:body.email,
                    distance:body.distance,
                    website:body.website,
                    phone:body.phone,
                    totalBedrooms:body.totalBedrooms,
                    rating:body.rating,
                    totalOutlets:body.totalOutlets,
                    obs:body.obs,
                    contacts:body.contacts,
                    groupProperties: {
                        create: body.properties.map((property) => ({
                            propertyID: property.id,
                            active:Object.hasOwn(property, "connActive") ? property.connActive : false,
                            status:Object.hasOwn(property, "connStatus") ? property.connStatus : 'PENDING',
                        }))
                    }
                }
            });
            const count = await prisma.counter.update({
                where:{
                    id:1,
                },
                data:{
                    count: {increment: 1}
                }
            })
            return { group, count }; 
        })

        // dont forget to add this
        // also PLEASE read the errors
        return new NextResponse(JSON.stringify({ transaction }), { status: 200 });
    } catch (error) {
        console.error("Erro ao introduzir registro:", error);
    } finally {
        await prisma.$disconnect(); // Desconexão do Prisma
    }
}

export async function GET() {
    try {
        const response = await prisma.group.findMany();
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

