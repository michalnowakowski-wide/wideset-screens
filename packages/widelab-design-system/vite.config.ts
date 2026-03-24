import react from '@vitejs/plugin-react-swc';
import { copyFileSync, cpSync, existsSync, readdirSync, readFileSync, rmSync, statSync, unlinkSync, writeFileSync } from 'fs';
import { createRequire } from 'module';
import { dirname, resolve } from 'path';
import postcss from 'postcss';
import { fileURLToPath } from 'url';
import { defineConfig } from 'vite';
import dts from 'vite-plugin-dts';
import tsconfigPaths from 'vite-tsconfig-paths';

const require = createRequire(import.meta.url);
const tailwindcssPlugin = require('@tailwindcss/postcss');

const __dirname = dirname(fileURLToPath(import.meta.url));

export default defineConfig(({ mode }) => {
  const isLibrary = mode === 'library';

  if (isLibrary) {
    return {
      plugins: [
        react(),
        tsconfigPaths(),
        dts({
          insertTypesEntry: true,
          rollupTypes: true,
          exclude: ['**/*.test.ts', '**/*.test.tsx', '**/*.stories.tsx', '**/__snapshots__/**'],
        }),
        {
          name: 'process-css',
          async writeBundle() {
            try {
              const distDir = resolve(__dirname, 'dist');
              const stylesSrcDir = resolve(__dirname, 'src/styles');
              
              // Define all theme files that need to be included in the final CSS
              const allThemeFiles = [
                'theme-base-tokens.css',
                'theme-light-tokens.css',
                'theme-light-semantic.css',
                'theme-dark-tokens.css',
                'theme-dark-semantic.css',
                'theme-desktop-tokens.css',
                'theme-desktop-semantic.css',
                'overrides.css',
              ];
              
              // Semantic files to extract utility classes from
              const semanticFiles = [
                'theme-light-semantic.css',
                'theme-dark-semantic.css',
                'theme-desktop-semantic.css',
              ];
              
              // Extract utility classes and collect file contents in one pass
              const utilityClassNames = new Set<string>();
              const themeFileContents = new Map<string, string>();
              
              // Read all theme files once and extract utility classes from semantic files
              for (const file of allThemeFiles) {
                const filePath = resolve(stylesSrcDir, file);
                if (existsSync(filePath)) {
                  const fileContent = readFileSync(filePath, 'utf-8');
                  themeFileContents.set(file, fileContent);
                  
                  // Extract utility classes from semantic files
                  if (semanticFiles.includes(file)) {
                    // Color utilities
                    const colorPatterns = [
                      { pattern: /--background-color-([^:]+):/g, prefix: 'bg-' },
                      { pattern: /--text-color-([^:]+):/g, prefix: 'text-' },
                      { pattern: /--border-color-([^:]+):/g, prefix: 'border-' },
                      { pattern: /--outline-color-([^:]+):/g, prefix: 'outline-' },
                      { pattern: /--fill-([^:]+):/g, prefix: 'fill-' },
                      { pattern: /--stroke-([^:]+):/g, prefix: 'stroke-' },
                      { pattern: /--decoration-([^:]+):/g, prefix: 'decoration-' },
                    ];
                    
                    for (const { pattern, prefix } of colorPatterns) {
                      const matches = Array.from(fileContent.matchAll(pattern));
                      for (const match of matches) {
                        const varName = match[1].trim();
                        utilityClassNames.add(`${prefix}${varName}`);
                      }
                    }
                  }
                  
                  // Extract radius utilities from desktop-semantic file
                  if (file === 'theme-desktop-semantic.css') {
                    const radiusPattern = /--radius-([^:]+):/g;
                    const matches = Array.from(fileContent.matchAll(radiusPattern));
                    for (const match of matches) {
                      const varName = match[1].trim();
                      utilityClassNames.add(`rounded-${varName}`);
                    }
                  }
                }
              }
              
              // Extract utility class names from utilities/ files
              const utilitiesDir = resolve(stylesSrcDir, 'utilities');
              if (existsSync(utilitiesDir)) {
                const utilityFiles = readdirSync(utilitiesDir).filter(f => f.endsWith('.css'));
                for (const file of utilityFiles) {
                  const filePath = resolve(utilitiesDir, file);
                  const fileContent = readFileSync(filePath, 'utf-8');
                  
                  // Extract @utility class names
                  const utilityMatches = Array.from(fileContent.matchAll(/@utility\s+([^\s{]+)/g));
                  for (const match of utilityMatches) {
                    const utilityName = match[1].trim();
                    utilityClassNames.add(utilityName);
                  }
                }
              }
              
              // Add standard spacing utilities (p-0 through p-96, etc.)
              for (let i = 0; i <= 96; i++) {
                ['p', 'px', 'py', 'pt', 'pr', 'pb', 'pl', 'm', 'mx', 'my', 'mt', 'mr', 'mb', 'ml', 'space-x', 'space-y', 'gap'].forEach(util => {
                  utilityClassNames.add(`${util}-${i}`);
                });
              }
              
              // Create a temporary file with all utility class names
              const tempContentFile = resolve(__dirname, 'src/.tailwind-content-temp.html');
              const utilityClassesString = Array.from(utilityClassNames)
                .map((cls) => `<div class="${cls}"></div>`)
                .join('\n');
              writeFileSync(tempContentFile, utilityClassesString);
              
              try {
                // Process the main CSS file through PostCSS/Tailwind
                const cssInput = readFileSync(resolve(stylesSrcDir, 'index.css'), 'utf-8');
                
                const result = await postcss([
                  tailwindcssPlugin({
                    content: [
                      resolve(__dirname, 'src/**/*.{ts,tsx,js,jsx,css}'),
                      tempContentFile,
                    ],
                  })
                ]).process(cssInput, {
                  from: resolve(stylesSrcDir, 'index.css'),
                  to: resolve(distDir, 'styles.css'),
                });
                
                // Append all theme CSS files to preserve variables
                let fullCss = result.css;
                for (const file of allThemeFiles) {
                  const content = themeFileContents.get(file);
                  if (content) {
                    fullCss += '\n\n' + content;
                  }
                }
                
                // Write the processed CSS with all theme variables to dist/styles.css
                writeFileSync(resolve(distDir, 'styles.css'), fullCss);
              } finally {
                // Clean up temporary file
                if (existsSync(tempContentFile)) {
                  unlinkSync(tempContentFile);
                }
              }
              
              // Copy deprecated directory to dist/deprecated so relative imports work
              const deprecatedSrc = resolve(stylesSrcDir, 'deprecated');
              const deprecatedDist = resolve(distDir, 'deprecated');
              if (existsSync(deprecatedSrc)) {
                cpSync(deprecatedSrc, deprecatedDist, { recursive: true });
              }
              
              // Copy utilities directory to dist/utilities so relative imports work
              const utilitiesSrc = resolve(stylesSrcDir, 'utilities');
              const utilitiesDist = resolve(distDir, 'utilities');
              if (existsSync(utilitiesSrc)) {
                cpSync(utilitiesSrc, utilitiesDist, { recursive: true });
              }
              
              // Copy all other CSS files from src/styles to dist (except index.css which we already processed)
              const files = readdirSync(stylesSrcDir);
              for (const file of files) {
                const srcPath = resolve(stylesSrcDir, file);
                const distPath = resolve(distDir, file);
                if (statSync(srcPath).isFile() && file.endsWith('.css') && file !== 'index.css') {
                  copyFileSync(srcPath, distPath);
                }
              }
              
              // Clean up unwanted files from dist
              const distFiles = readdirSync(distDir);
              for (const file of distFiles) {
                const filePath = resolve(distDir, file);
                if (statSync(filePath).isFile()) {
                  // Remove vite.svg
                  if (file === 'vite.svg') {
                    rmSync(filePath);
                  }
                  // Note: WarningRound chunk files are needed by the bundle, so we don't delete them
                }
              }
            } catch (err) {
              console.error('Could not process CSS files:', err);
              throw err;
            }
          },
        },
      ],
      build: {
        lib: {
          entry: {
            index: resolve(__dirname, 'src/index.ts'),
            icons: resolve(__dirname, 'src/icons/index.ts'),
          },
          name: 'WidelabDesignSystem',
          formats: ['es', 'cjs'],
          fileName: (format, entryName) => `${entryName}.${format === 'es' ? 'mjs' : 'cjs'}`,
        },
        rollupOptions: {
          external: [
            'react',
            'react-dom',
            'react/jsx-runtime',
          ],
          output: {
            globals: {
              react: 'React',
              'react-dom': 'ReactDOM',
            },
          },
        },
        cssCodeSplit: false,
        sourcemap: true,
      },
    };
  }

  // Development mode (default)
  return {
    plugins: [react(), tsconfigPaths()],
  };
});
