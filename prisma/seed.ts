import "dotenv/config";
import bcrypt from "bcryptjs";
import { prisma } from "../src/lib/prisma";
import { SYSTEM_ITEM_TYPES, type SystemItemTypeSlug } from "../src/lib/item-types";
import { DEMO_USER, SEED_COLLECTIONS } from "./seed-data";

const BCRYPT_ROUNDS = 12;

// System types have a null userId, so the [userId, slug] unique index does not
// apply to them: look each one up by slug instead of using upsert.
async function seedSystemItemTypes() {
  const typeIds = new Map<SystemItemTypeSlug, string>();

  for (const type of SYSTEM_ITEM_TYPES) {
    const existing = await prisma.itemType.findFirst({
      where: { slug: type.slug, userId: null },
      select: { id: true },
    });
    const data = { ...type, isSystem: true };
    const { id } = existing
      ? await prisma.itemType.update({ where: { id: existing.id }, data })
      : await prisma.itemType.create({ data });
    typeIds.set(type.slug, id);
  }

  return typeIds;
}

async function seedDemoUser() {
  const password = await bcrypt.hash(DEMO_USER.password, BCRYPT_ROUNDS);
  const data = { name: DEMO_USER.name, password, isPro: false, emailVerified: new Date() };

  return prisma.user.upsert({
    where: { email: DEMO_USER.email },
    update: data,
    create: { email: DEMO_USER.email, ...data },
  });
}

async function seedCollections(userId: string, typeIds: Map<SystemItemTypeSlug, string>) {
  // Start from a clean slate so the seed can be re-run without duplicates
  await prisma.item.deleteMany({ where: { userId } });
  await prisma.collection.deleteMany({ where: { userId } });
  await prisma.tag.deleteMany({ where: { userId } });

  const contentTypes = new Map(SYSTEM_ITEM_TYPES.map((t) => [t.slug, t.contentType]));

  for (const collection of SEED_COLLECTIONS) {
    await prisma.collection.create({
      data: {
        name: collection.name,
        description: collection.description,
        isFavorite: collection.isFavorite ?? false,
        userId,
        items: {
          create: collection.items.map(({ type, tags = [], ...item }) => ({
            item: {
              create: {
                ...item,
                contentType: contentTypes.get(type)!,
                itemTypeId: typeIds.get(type)!,
                userId,
                tags: {
                  connectOrCreate: tags.map((name) => ({
                    where: { userId_name: { userId, name } },
                    create: { name, userId },
                  })),
                },
              },
            },
          })),
        },
      },
    });
  }
}

async function main() {
  const typeIds = await seedSystemItemTypes();
  console.log(`✔ System item types: ${typeIds.size}`);

  const user = await seedDemoUser();
  console.log(`✔ Demo user: ${user.email}`);

  await seedCollections(user.id, typeIds);
  const itemCount = SEED_COLLECTIONS.reduce((sum, c) => sum + c.items.length, 0);
  console.log(`✔ Collections: ${SEED_COLLECTIONS.length}, items: ${itemCount}`);
}

main()
  .catch((error: unknown) => {
    console.error("✖ Seed failed:", error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
