import "dotenv/config";
import postgres from "@prisma/orm-postgres/runtime";
import { contractFromJson } from "@prisma/orm-postgres/static";
import schemaJson from "../../prisma/schema.json" with { type: "json"
};
const contract = contractFromJson(schemaJson);
export const db = postgres({
    contract,
    url: process.env["database_url"]
});
