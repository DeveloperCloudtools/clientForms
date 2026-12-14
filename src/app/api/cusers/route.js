import { NextResponse } from "next/server"; // Removendo NextRequest pois não está em uso
import prisma from "../../../../lib/prisma";

// export async function POST(req) {
//     const body = await req.json();
//     // console.log(body);
    
//     try {
//         const createdUser = await prisma.user.create({
//             data:
//             {
//                 name:body.name,
//                 email:body.email,
//                 phone:body.phone,
//                 hotelName:body.hotelName,
//                 jobTitle:body.jobTitle,
//                 company:body.company,
//                 opSystem:body.opSystem,
//                 antivirus:body.antivirus,
//                 antivirusVersion:body.antivirusVersion
//             }
//         });
        
//         // dont forget to add this
//         // also PLEASE read the errors
//         return new NextResponse(JSON.stringify({ createdUser }), { status: 200 });
//     } catch (error) {
//         console.error("Erro ao introduzir registro:", error);
//     } finally {
//         await prisma.$disconnect(); // Desconexão do Prisma
//     }
// }

// // not in use
// export async function GET() {
//     try {
//         const response = await prisma.user.findMany({
//             select:{
//                 id:true,
//                 nomeCompleto:true
//             }
//         });
//         return new NextResponse(JSON.stringify({ response }), { status: 200 });
//     } catch (error) {
//         console.error("Erro ao buscar registros:", error);
//         return new NextResponse(
//             JSON.stringify({ error: "Failed to fetch records" }),
//             { status: 500 }
//         );
//     } finally {
//         await prisma.$disconnect(); // Desconexão do Prisma
//     }
// }

export async function POST(req) {
    const body = await req.json();
    try {
        const transaction = prisma.$transaction(async (tx) => {
            const user = await prisma.user.create({
                data:
                {
                    name:body.name,
                    email:body.email,
                    phone:body.phone,
                    hotelName:body.hotelName,
                    jobTitle:body.jobTitle,
                    company:body.company,
                    opSystem:body.opSystem,
                    antivirus:body.antivirus,
                    antivirusVersion:body.antivirusVersion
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
            return { user, count }; 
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