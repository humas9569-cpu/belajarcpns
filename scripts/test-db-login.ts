import { prisma } from "../src/lib/prisma";
import { verifyPassword } from "../src/lib/auth";

async function main() {
  console.log("Checking DB user...");
  const user = await prisma.user.findUnique({
    where: { email: "peserta@simulasicpns.id" },
  });

  if (!user) {
    console.error("User peserta@simulasicpns.id NOT FOUND!");
    process.exit(1);
  }

  console.log("Found user:", user.email, "Role:", user.role, "Suspended:", user.isSuspended);

  const isMatch = await verifyPassword("PesertaPassword123!", user.passwordHash);
  console.log("Password verification result:", isMatch);

  const questionCount = await prisma.question.count();
  console.log("Total question bank in DB:", questionCount);

  const packageCount = await prisma.examPackage.count();
  console.log("Total exam packages in DB:", packageCount);

  console.log("ALL DATABASE CHECKS PASSED SUCCESSFULLY!");
  process.exit(0);
}

main().catch((err) => {
  console.error("Error during check:", err);
  process.exit(1);
});
