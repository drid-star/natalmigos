import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

const VIRTUAL_ID = 'virtual:christmas-content';
const RESOLVED_VIRTUAL_ID = '\0' + VIRTUAL_ID;
const IMAGE_EXT_RE = /\.(png|jpe?g|webp)$/i;

function walkFiles(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  const results: string[] = [];
  for (const entry of fs.readdirSync(dir, {withFileTypes: true})) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(full));
    } else {
      results.push(full);
    }
  }
  return results;
}

function copyMatchingFiles(srcDir: string, distDir: string, filterFn: (file: string) => boolean) {
  for (const absPath of walkFiles(srcDir)) {
    if (!filterFn(absPath)) continue;
    const rel = path.relative(srcDir, absPath);
    const dest = path.join(distDir, rel);
    fs.mkdirSync(path.dirname(dest), {recursive: true});
    fs.copyFileSync(absPath, dest);
  }
}

function normalizeBasePath(raw?: string): string {
  if (!raw || raw.trim() === '' || raw.trim() === '/') return '/';
  const cleaned = raw.trim().replace(/^\/+|\/+$/g, '');
  return cleaned ? `/${cleaned}/` : '/';
}

export default defineConfig(() => {
  const rootDir = import.meta.dirname;
  const contentDir = path.resolve(rootDir, 'src/conteudo');

  return {
    base: normalizeBasePath(process.env.VITE_BASE_PATH),
    plugins: [
      react(),
      tailwindcss(),
      // Bundles all editable .txt content and image path maps into a single module
      // so initial preview load makes 0 extra HTTP requests for src/conteudo/*.
      {
        name: 'virtual-christmas-content',
        resolveId(id: string) {
          if (id === VIRTUAL_ID) return RESOLVED_VIRTUAL_ID;
          return undefined;
        },
        load(id: string) {
          if (id !== RESOLVED_VIRTUAL_ID) return undefined;

          const poemTextModules: Record<string, string> = {};
          const allTextModules: Record<string, string> = {};
          const allImageModules: Record<string, string> = {};

          const files = walkFiles(contentDir).sort((a, b) => a.localeCompare(b));
          for (const absPath of files) {
            const relFromRoot = '/' + path.relative(rootDir, absPath).split(path.sep).join('/');
            if (absPath.toLowerCase().endsWith('.txt')) {
              const raw = fs.readFileSync(absPath, 'utf8');
              if (relFromRoot.startsWith('/src/conteudo/poemas/')) {
                poemTextModules[relFromRoot] = raw;
              }
              if (relFromRoot.startsWith('/src/conteudo/presentes/')) {
                allTextModules[relFromRoot] = raw;
              }
            } else if (
              relFromRoot.startsWith('/src/conteudo/presentes/') &&
              IMAGE_EXT_RE.test(absPath)
            ) {
              allImageModules[relFromRoot] = relFromRoot;
            }
          }

          return [
            `export const poemTextModules = ${JSON.stringify(poemTextModules)};`,
            `export const allTextModules = ${JSON.stringify(allTextModules)};`,
            `export const allImageModules = ${JSON.stringify(allImageModules)};`,
          ].join('\n');
        },
      },
      // Copies src/assets and src/conteudo images into dist/ so root-relative URLs
      // resolve in production builds too.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(rootDir, 'dist');
          const srcAssets = path.resolve(rootDir, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
          const srcPresentes = path.resolve(rootDir, 'src/conteudo/presentes');
          const distPresentes = path.resolve(distDir, 'src/conteudo/presentes');
          if (fs.existsSync(distDir) && fs.existsSync(srcPresentes)) {
            copyMatchingFiles(srcPresentes, distPresentes, (file) => IMAGE_EXT_RE.test(file));
          }
        },
      },
    ],
    // Pre-bundle pre-installed React hook libraries at boot so lazy discovery
    // with HMR disabled cannot split React across mismatched .vite/deps hashes.
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client'],
    },
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@': path.resolve(rootDir, '.'),
      },
    },
    server: {
      allowedHosts: true as const,
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
    preview: {
      allowedHosts: true as const,
    },
  };
});
