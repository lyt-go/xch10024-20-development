import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { build } from 'esbuild'

const here = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(here, '..')

const aliasPlugin = {
  name: 'at-alias',
  setup(bundler) {
    bundler.onResolve({ filter: /^@\// }, (args) => {
      const target = path.join(root, 'src', args.path.slice(2))
      if (fs.existsSync(`${target}.ts`)) return { path: `${target}.ts` }
      if (fs.existsSync(path.join(target, 'index.ts'))) {
        return { path: path.join(target, 'index.ts') }
      }
      return { path: target }
    })
  },
}

const entry = process.argv[2] ?? 'scenario.ts'

await build({
  entryPoints: [path.join(here, entry)],
  bundle: true,
  platform: 'node',
  format: 'esm',
  outfile: path.join(here, '.build', 'scenario.mjs'),
  plugins: [aliasPlugin],
  logLevel: 'warning',
})

await import(path.join(here, '.build', 'scenario.mjs'))
