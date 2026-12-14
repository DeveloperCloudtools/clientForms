import { NextResponse } from "next/server"; // Removendo NextRequest pois não está em uso
import prisma from "../../../../lib/prisma";

export async function POST(req) {
    const body = await req.json();

    console.log("Body",body);

    if (!Object.hasOwn(body, "active")) {
        body['active'] = true;
    }
    console.log("Body 2",body);
    
    try {
        const transaction = prisma.$transaction(async (tx) => {
            const userBO = await prisma.userBO.create({
                data:
                {
                    name:body.name,
                    email:body.email,
                    password:body.password,
                    active:body.active,
                }
            });
            return userBO; 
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
        const response = await prisma.userBO.findMany();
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

