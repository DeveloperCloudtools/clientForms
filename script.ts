
'use server';

import { all } from "axios";
import { prisma } from "./lib/prisma";

export async function getGrupos() {
  // Example: Fetch all records from a table
  // Replace 'user' with your actual model name
    const allGrupos = await prisma.grupohoteleiro.findMany({
        select:{
            id: true,
            nomeGrupo: true
        }
    });
    console.log("All Grupos:", JSON.stringify(allGrupos, null, 2));
    console.log("LOG: ", allGrupos);
    return (allGrupos);
}

getGrupos()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });