import { NextResponse } from "next/server"; // Removendo NextRequest pois não está em uso
import prisma from "../../../../lib/prisma";

export async function GET() {
    try {
        const response = await prisma.app.findMany();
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
            const app = await prisma.app.create({
                data:
                {
                    name:body.name,
                    order:body.order,
                    slug:body.slug,
                }
            });
            const count = await prisma.counter.update({
                where:{
                    id:5,
                },
                data:{
                    count: {increment: 1}
                }
            })
            return { app, count }; 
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

export async function PATCH(req) {
    const body = await req.json();
    const app = {
        name: body.name,
        active: body.active,
        slug:body.slug,
        order:body.order,
        updatedAt: new Date(),
    }

    try {
        const updateApp = await prisma.app.update({
            where: {
                id: body.id
            },
            data: app,
        });
        
        // dont forget to add this
        // also PLEASE read the errors
        return new NextResponse(JSON.stringify({ updateApp }), { status: 200 });
    } catch (error) {
        console.error("Erro ao introduzir registro:", error);
    } finally {
        await prisma.$disconnect(); // Desconexão do Prisma
    }
}