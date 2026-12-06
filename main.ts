import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Thank you for your message. I am currently out of office and will reply when I return, unless this is another haiku about your toaster.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
