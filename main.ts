import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "fs";

mkdirSync("/output", { recursive: true });
for (const name of readdirSync("/input")) {
  if (!name.endsWith(".in")) continue;
  const words = readFileSync("/input/" + name, "utf8").trim().split(/\s+/);
  const count = parseInt(words[0], 10);
  const answers = words
    .slice(1, 1 + count)
    .map((word) =>
      word.replace(/(.)\1*/g, (run, ch) => String(run.length) + ch),
    );
  writeFileSync(
    "/output/" + name.replace(/\.in$/, ".out"),
    answers.join("\n") + "\n",
  );
}
