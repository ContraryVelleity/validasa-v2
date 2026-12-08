// Reports imported Hugeicons names that the file never uses again.
const fs = require("fs");

const files = process.argv.slice(2);
let bad = 0;

for (const file of files) {
  const source = fs.readFileSync(file, "utf8");
  const names = [...source.matchAll(/import\s*\{([^}]+)\}\s*from\s*["'][^"']+["']/g)]
    .flatMap((match) => match[1].split(",").map((part) => part.trim()))
    .filter(Boolean)
    .map((part) => part.replace(/^type\s+/, "").split(/\s+as\s+/).pop())
    .filter(Boolean);

  const body = source.replace(/import[\s\S]*?from\s*["'][^"']+["'];?/g, "");

  const unused = names.filter((name) => {
    if (name === "type") return false;
    return !new RegExp(`\\b${name}\\b`).test(body);
  });

  if (unused.length) {
    bad++;
    console.log(`UNUSED  ${file}: ${unused.join(", ")}`);
  } else {
    console.log(`ok      ${file}`);
  }
}

process.exitCode = bad ? 1 : 0;
