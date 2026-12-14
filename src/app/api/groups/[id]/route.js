import { NextResponse } from "next/server"; // Removendo NextRequest pois não está em uso
import prisma from "../../../../../lib/prisma";

export async function GET(req) {
    const id = parseInt(req.url.split("/").pop());
    
    try {
        const group = await prisma.group.findUnique({
            where:{
                id:id
            },
            include:{
                groupProperties:{
                    where:{
                        active:true
                    },
                    include:{
                        property:true,
                        property:{
                            include:{
                                companyProperties:{
                                    where:{
                                        active:true
                                    },
                                    include:{
                                        company:true
                                    }
                                }
                            }
                        }
                    },
                }
            }
        })

        return new NextResponse(JSON.stringify({ group }), { status: 200 });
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
    const id = body.obj.id;
    const group = body.obj;
    //console.log("Group: ",group); 

    if (Object.hasOwn(group, "id")) {
        delete group.id;
    }
    if (Object.hasOwn(group, "groupProperties")) {
        delete group.groupProperties;
    }
    if (Object.hasOwn(group, "companyProperties")) {
        delete group.companyProperties;
    }
    if (Object.hasOwn(group, "updatedAt")) {
        group.updatedAt = new Date();
    } else {
        group['updatedAt'] = new Date();
    }

    try {
        const updateGroup = await prisma.group.update({
            where: {
                id: id
            },
            data: group,
        });
        
        // dont forget to add this
        // also PLEASE read the errors
        return new NextResponse(JSON.stringify({ updateGroup }), { status: 200 });
    } catch (error) {
        console.error("Erro ao introduzir registro:", error);
    } finally {
        await prisma.$disconnect(); // Desconexão do Prisma
    }
}
