import { NextResponse } from "next/server"; // Removendo NextRequest pois não está em uso
import prisma from "../../../../../lib/prisma";

export async function GET(req) {
    const url = req.url;
    const params=url.split("?")[1];
    const usp = new URLSearchParams(params);
    const column = usp.get('selectedField');
    const value = usp.get('inputField');
    const operator = usp.get('operator');
    const skip = parseInt(usp.get('skip'));
    const take = parseInt(usp.get('take'));
    let isActive = usp.get('isActive');
    //console.log("Operator: ",operator);
    //console.log("Value: ",value);
    
    
    try {
        const response = await prisma.company.findMany({
            skip:skip,
            take:take,
            where: {
                AND:[
                    !column ? {}
                    : operator == 'contains' ? { [column]: { [operator] : value } } 
                    : operator == 'notContains' ? { NOT: { [column]: { contains : value }} }
                    : operator == 'equals' ? { [column]: { [operator] : value } }
                    : operator == 'notEquals' ? { [column]: { not : value } } // not case sensitive
                    : operator == 'isEmpty' ? { OR: [ {[column]:""} ]} 
                    : operator == 'isNotEmpty' ? { NOT: { [column]: null, [column]:"" } }
                    : {}
                ,
                    !isActive ? {}
                    : isActive != null ? { active:( isActive==='true' ? true : false) }
                    : {} 
                
                ]
            }
        });

        // count cant be inside previous func cuz of skip/take
        const count = await prisma.company.count({
            where:{
                AND:[
                        !column ? {}
                        : operator == 'contains' ? { [column]: { [operator] : value } } // not case sensitive
                        : operator == 'notContains' ? { NOT: { [column]: { contains : value }} }
                        : operator == 'equals' ? { [column]: { [operator] : value } }
                        : operator == 'notEquals' ? { [column]: { not : value } } // not case sensitive
                        : operator == 'isEmpty' ? { OR: [ {[column]:""} ]} 
                        : operator == 'isNotEmpty' ? { NOT: { [column]: null, [column]:"" } }
                        : {}
                    ,
                        !isActive ? {}
                        : isActive != null ? { active:( isActive==='true' ? true : false) }
                        : {} 
                    
                ]
            }
        })

        console.log("Response: ",response.length);
        console.log("Count: ",count);
        
        
        return new NextResponse(JSON.stringify({ response, count }), { status: 200 });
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

