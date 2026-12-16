import "dotenv/config";
import { prisma } from "../src/lib/prisma";

const DEMO_EMAIL = "demo@devstash.io";

interface TableRow {
  name: string;
}

async function checkConnection() {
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

async function showSystemItemTypes() {
  const types = await prisma.itemType.findMany({
    where: { isSystem: true },
    include: { _count: { select: { items: true } } },
    orderBy: { name: "asc" },
  });

  console.log(`\n✔ System item types (${types.length}):`);
  console.table(
    types.map((t) => ({
      name: t.name,
      slug: t.slug,
      icon: t.icon,
      color: t.color,
      contentType: t.contentType,
      pro: t.requiresPro,
      items: t._count.items,
    })),
  );
}

async function showDemoData() {
  const user = await prisma.user.findUnique({
    where: { email: DEMO_EMAIL },
    include: {
      collections: {
        orderBy: { name: "asc" },
        include: {
          items: {
            orderBy: { item: { title: "asc" } },
            include: { item: { include: { itemType: true } } },
          },
        },
      },
    },
  });

  if (!user) {
    console.log(`\n⚠ Demo user ${DEMO_EMAIL} not found. Run: npx prisma db seed`);
    return;
  }

  console.log(`\n✔ Demo user: ${user.name} <${user.email}>`);
  console.log(`  isPro: ${user.isPro}, emailVerified: ${user.emailVerified?.toISOString() ?? "no"}, password set: ${!!user.password}`);

  console.log(`\n✔ Collections (${user.collections.length}):`);
  for (const collection of user.collections) {
    console.log(`\n  ${collection.name} (${collection.items.length} items): ${collection.description ?? ""}`);
    for (const { item } of collection.items) {
      const detail = item.url ?? item.language ?? item.contentType;
      console.log(`    - [${item.itemType.name}] ${item.title} (${detail})`);
    }
  }
}

async function main() {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is not set. Add it to .env");
  }

  await checkConnection();
  await showSystemItemTypes();
  await showDemoData();
}

main()
  .catch((error: unknown) => {
    console.error("✖ Database test failed:", error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
