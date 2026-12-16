import "dotenv/config";
import { prisma } from "../src/lib/prisma";

interface TableRow {
  name: string;
}

async function main() {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is not set. Add it to .env");
  }

  const [{ version }] = await prisma.$queryRaw<{ version: string }[]>`SELECT version()`;
  console.log("✔ Connected:", version.split(",")[0]);

  const tables = await prisma.$queryRaw<TableRow[]>`
    SELECT table_name::text AS name
    FROM information_schema.tables
    WHERE table_schema = 'public'
    ORDER BY name
  `;
  console.log(`✔ Tables (${tables.length}):`, tables.map((t) => t.name).join(", "));

  const [users, itemTypes, items, collections, tags] = await Promise.all([
    prisma.user.count(),
    prisma.itemType.count(),
    prisma.item.count(),
    prisma.collection.count(),
    prisma.tag.count(),
  ]);
  console.log("✔ Row counts:", { users, itemTypes, items, collections, tags });
}

main()
  .catch((error: unknown) => {
    console.error("✖ Database test failed:", error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
