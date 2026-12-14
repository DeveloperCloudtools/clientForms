// this relates users and apps by adding rows to the userApps table
import { NextResponse } from "next/server"; // Removendo NextRequest pois não está em uso
import prisma from "../../../../lib/prisma";

export async function POST(req) {
    const body = await req.json();
    // id from returned user (last inserted)
    const userId = body.createdUser.id;
    const userApps = body.userApps;
    const userAppArray = [];
    let i = 1;
    let position = 0;

    for (let [key, value] of Object.entries(userApps)) {
        
        if (value) {
            var userApp = {userID:userId, appID:i};
            userAppArray[position]=userApp;
            position++;
        }
        i++;
    }
    
    try {
        const newuserApps = await prisma.userApp.createMany({
            data:userAppArray
        });
        // dont forget to add this
        // also PLEASE read the errors
        return new NextResponse(JSON.stringify({ newuserApps }), { status: 200 });
    } catch (error) {
        console.error("Erro ao introduzir registro:", error);
    } finally {
        await prisma.$disconnect(); // Desconexão do Prisma
    }
}

// not in use
export async function GET() {
    try {
        const response = await prisma.user.findMany({
            select:{
                id:true,
                nomeCompleto:true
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

