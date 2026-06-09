import prisma from "../utils/prisma.js";

// Emprunter un livre
async function emprunterLivre(livreId: number, parQui: string) {
  // 1. Creer l'emprunt
  const emprunt = await prisma.emprunt.create({
    data: {
      livreId,
      empruntePar: parQui,
    },
  });

  // 2. Marquer le livre comme indisponible
  await prisma.livre.update({
    where: { id: livreId },
    data: { disponible: false },
  });

  return emprunt;
}

async function listerEmprunts() {
  return prisma.emprunt.findMany({
    include: { livre: true },
  });
}

// Retourner un livre (rendre l'emprunt)
async function rendreLivre(empruntId: number) {
  const emprunt = await prisma.emprunt.delete({
    where: { id: empruntId },
  });

  await prisma.livre.update({
    where: { id: emprunt.livreId },
    data: { disponible: true },
  });

  return emprunt;
}

async function main() {
  console.log("\n--- Emprunter le livre #6 ---");
  console.log(await emprunterLivre(5, "Charles"));

  console.log("\n--- Liste des emprunts ---");
  console.log(await listerEmprunts());

  console.log("\n--- Rendre l'emprunt #1 ---");
  console.log(await rendreLivre(1));

  console.log("\n--- Liste des emprunts apres retour ---");
  console.log(await listerEmprunts());

  await prisma.$disconnect();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
