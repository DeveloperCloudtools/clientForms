import { NextResponse } from "next/server"; // Removendo NextRequest pois não está em uso
import prisma from "../../../../../lib/prisma";

export async function GET(req) {
    const id = parseInt(req.url.split("/").pop());
    
    try {
        const company = await prisma.company.findUnique({
            where:{
                id:id
            },
            include:{
                companyProperties:{
                    where:{
                        active:true
                    },
                    include:{
                        property:true,
                        property:{
                            include:{
                                groupProperties:{
                                    where:{
                                        active:true
                                    },
                                    include:{
                                        group:true
                                    }
                                }
                            }
                        }
                    }
                }
            }
        })
        
        return new NextResponse(JSON.stringify({ company }), { status: 200 });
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
    const company = body.obj;
    //console.log("Company: ",company); 

    if (Object.hasOwn(company, "id")) {
        delete company.id;
    }
    if (Object.hasOwn(company, "groupProperties")) {
        delete company.groupProperties;
    }
    if (Object.hasOwn(company, "companyProperties")) {
        delete company.companyProperties;
    }
    if (Object.hasOwn(company, "updatedAt")) {
        company.updatedAt = new Date();
    } else {
        company['updatedAt'] = new Date();
    }
    // console.log("Company: ",company); 

    try {
        const updateCompany = await prisma.company.update({
            where: {
                id: id
            },
            data: company,
        });
        
        // dont forget to add this
        // also PLEASE read the errors
        return new NextResponse(JSON.stringify({ updateCompany }), { status: 200 });
    } catch (error) {
        console.error("Erro ao introduzir registro:", error);
    } finally {
        await prisma.$disconnect(); // Desconexão do Prisma
    }
}