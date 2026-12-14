import { NextResponse } from "next/server"; // Removendo NextRequest pois não está em uso
import prisma from "../../../../lib/prisma";

export async function GET() {
    try {
        const response = await prisma.property.findMany({
            select:{
                id:true,
                name:true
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

export async function POST(req) {
    const body = await req.json();
    
    try {
        const transaction = prisma.$transaction(async (tx) => {
            const property = await prisma.property.create({
                data:
                {
                    name:body.name,
                    type:body.type,
                    rnet:body.rnet,
                    nif:body.nif,
                    country:body.country,
                    address:body.address,
                    postalCode:body.postalCode,
                    locality:body.locality,
                    distance:body.distance,
                    email:body.email,
                    phone:body.phone,
                    website:body.website,
                    totalBedrooms:body.totalBedrooms,
                    rating:body.rating,
                    totalOutlets:body.totalOutlets,
                    obs:body.obs,
                    contacts:body.contacts,
                    groupProperties: {
                        ...(body.group
                        ? {
                            create: ({
                                groupID: body.group.id,
                                active:Object.hasOwn(body.group, "connActive") ? body.group.connActive : false,
                                status:Object.hasOwn(body.group, "connStatus") ? body.group.connStatus : 'PENDING',
                            })
                        } : {})
                    },
                    // add a row in the table companyProperties
                    // if field company is NOT empty/0
                    companyProperties: {
                        ...(body.company
                        ? {
                            create: ({
                                companyID: body.company.id,
                                active:Object.hasOwn(body.company, "connActive") ? body.company.connActive : false,
                                status:Object.hasOwn(body.company, "connStatus") ? body.company.connStatus : 'PENDING',
                            })
                        } : {})
                    },
                }
            });
            const count = await prisma.counter.update({
                where:{
                    id:3,
                },
                data:{
                    count: {increment: 1}
                }
            })
            return { property, count }; 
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