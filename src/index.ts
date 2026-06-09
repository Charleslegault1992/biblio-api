import prisma from "../utils/prisma.js";

async function seed() {
  const livres = await prisma.livre.createMany({
    data: [
      {
        titre: "Le petit Prince",
        auteur: "Antoine de Saint-Exupery",
        annee: 1943,
        disponible: true,
      },
      {
        titre: "1984",
        auteur: "George Orwell",
        annee: 1949,
        disponible: true,
      },
      {
        titre: "L'Etranger",
        auteur: "Albert Camus",
        annee: 1942,
        disponible: true,
      },
      {
        titre: "Fahrenheit 451",
        auteur: "Ray Bradbury",
        annee: 1953,
        disponible: true,
      },
      {
        titre: "Harry Potter a l'ecole des sorciers",
        auteur: "J. K. Rowling",
        annee: 1997,
        disponible: true,
      },
    ],
  });
  console.log("Cree :", livres);
}




async function main() {
  await seed();
  await prisma.$disconnect();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
