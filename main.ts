import { writeFileSync, mkdirSync } from "node:fs";

const line = "The numbers are late because \"Final\" doesn't add up, \"Final (2)\" does, and I'm waiting to hear from whoever made \"Final_v3_USE THIS\", who left in March.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
