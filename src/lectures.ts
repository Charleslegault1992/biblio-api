import prisma from "../utils/prisma.js";

async function getTousLesLivres() {
  return prisma.livre.findMany();
}

async function getLivresDisponibles() {
  return prisma.livre.findMany({
    where: { disponible: true },
  });
}

async function getLivreParId(id: number) {
  return prisma.livre.findUnique({
    where: { id },
  });
}

async function chercherParAuteur(motCle: string) {
  return prisma.livre.findMany({
    where: {
      auteur: { contains: motCle, mode: "insensitive" },
    },
  });
}

async function main() {
  console.log("\n--- Tous les livres ---");
  console.log(await getTousLesLivres());

  console.log("\n--- Livres disponibles ---");
  console.log(await getLivresDisponibles());

  console.log("\n--- Livre #1 ---");
  console.log(await getLivreParId(6));

  console.log("\n--- Recherche : 'saint' ---");
  console.log(await chercherParAuteur("saint"));

  await prisma.$disconnect();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});