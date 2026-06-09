import prisma from "../utils/prisma.js";

// Marquer un livre comme indisponible (emprunte)
async function marquerIndisponible(id: number) {
  return prisma.livre.update({
    where: { id },
    data: { disponible: false },
  });
}

// Corriger l'annee d'un livre
async function corrigerAnnee(id: number, nouvelleAnnee: number) {
  return prisma.livre.update({
    where: { id },
    data: { annee: nouvelleAnnee },
  });
}

async function main() {
  console.log(await marquerIndisponible(6));
  console.log(await corrigerAnnee(7, 2024));

  await prisma.$disconnect();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
