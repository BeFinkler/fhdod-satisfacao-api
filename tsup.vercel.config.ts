import { defineConfig } from 'tsup'

// Build da API para a Vercel: só o app (src/vercel.ts), num arquivo, com o cliente gerado do Prisma dentro. As
// dependências do package.json ficam de fora e são lidas do node_modules, que a Vercel copia para a função.
export default defineConfig({
  entry: { vercel: 'src/vercel.ts' },
  format: ['esm'],
  platform: 'node',
  target: 'node24',
  outDir: 'dist-vercel',
  clean: true,
  sourcemap: true,
})
