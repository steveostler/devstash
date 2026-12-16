import "dotenv/config";
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    // Direct (non-pooled) Neon URL: migrations cannot run through the pooler
    url: process.env.DIRECT_URL ?? "",
  },
});
