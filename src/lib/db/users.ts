import { cache } from "react";
import { prisma } from "@/lib/prisma";

// Temporary until auth is in place: the dashboard shows the seeded demo user's data.
const DEMO_USER_EMAIL = "demo@devstash.io";

export const getCurrentUserId = cache(async (): Promise<string> => {
  const user = await prisma.user.findUnique({
    where: { email: DEMO_USER_EMAIL },
    select: { id: true },
  });
  if (!user) throw new Error(`User ${DEMO_USER_EMAIL} not found. Run \`npx prisma db seed\`.`);
  return user.id;
});
