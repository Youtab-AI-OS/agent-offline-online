// Cheerio-select 2 and css-select 6 still read isTag from domutils.
// domutils 4 removed the re-export. Keep its patched traversal implementation.
import { appendFileSync } from "node:fs"
import { createRequire } from "node:module"
import { join } from "node:path"

const local = createRequire(join(process.cwd(), "package.json"))
if (!local("domutils").isTag) {
  appendFileSync(local.resolve("domutils"), '\nexport { isTag } from "domhandler";\n')
}
