import { definePrismaConfig } from "prisma/config";
import dotenv from 'dotenv'
dotenv.config()
import { defineConfig } from "@prisma/orm-postgres/config";


export default definePrismaConfig({
  skills: {
    // agents: ["claude", "cursor", "agents", "devin"],
    check:false
  },
  orm:defineConfig({
    contract: "./prisma/schema.prisma",
    db: {
      connection: process.env["database_url"]!
    }
  })
});
