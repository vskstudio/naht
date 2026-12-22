import { readFileSync } from "node:fs"
import { join } from "node:path"

const root = join(import.meta.dir, "..")
const expected = readFileSync(join(root, ".bun-version"), "utf8").trim()
const image = /^FROM oven\/bun:([\d.]+)/m.exec(readFileSync(join(root, "Dockerfile"), "utf8"))?.[1]

if (image !== expected) {
    console.error(`Dockerfile uses bun ${image}, .bun-version asks for ${expected}.`)
    process.exit(1)
}

if (Bun.version !== expected) {
    console.error(
        [
            `This site needs bun ${expected}, you are running ${Bun.version} (${process.execPath}).`,
            `Fix: curl -fsSL https://bun.sh/install | bash -s "bun-v${expected}"`,
        ].join("\n"),
    )
    process.exit(1)
}
