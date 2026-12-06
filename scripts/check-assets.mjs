import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const errors = [];

function readText(relPath) {
  return fs.readFileSync(path.join(root, relPath), 'utf8');
}

function extractMatches(text, regex) {
  return Array.from(text.matchAll(regex), (m) => m[1]);
}

function checkPublicFile(webPath, sourceFile) {
  const fullPath = path.join(root, 'public', webPath.replace(/^\//, ''));
  if (!fs.existsSync(fullPath)) {
    errors.push(`Brak pliku w public/: ${webPath} (użyty w ${sourceFile})`);
  }
}

const charactersTs = readText('src/data/characters.ts');
const tracksTs = readText('src/data/tracks.ts');
const lektorTs = readText('src/data/lektorCards.ts');
const sitemapXml = readText('public/sitemap.xml');

const charImages = extractMatches(charactersTs, /imageSrc:\s*'([^']+)'/g);
const charAudios = extractMatches(charactersTs, /audioSrc:\s*'([^']+)'/g);
const trackAudios = [
  ...extractMatches(tracksTs, /audioSrc:\s*'([^']+)'/g),
  ...extractMatches(tracksTs, /acapellaSrc:\s*'([^']+)'/g),
];
const lektorAudios = extractMatches(lektorTs, /audioSrc:\s*'([^']+)'/g);

for (const img of charImages) {
  checkPublicFile(img, 'src/data/characters.ts');
  if (!img.endsWith('.webp') && !img.endsWith('.avif')) {
    errors.push(`Obraz postaci powinien być w WebP/AVIF: ${img}`);
  }
  if (!sitemapXml.includes(img)) {
    errors.push(`Brak wpisu w public/sitemap.xml dla obrazu: ${img}`);
  }
}

for (const [list, src] of [
  [charAudios, 'src/data/characters.ts'],
  [trackAudios, 'src/data/tracks.ts'],
  [lektorAudios, 'src/data/lektorCards.ts'],
]) {
  for (const audio of list) {
    checkPublicFile(audio, src);
    if (audio.endsWith('.wav')) {
      errors.push(`Nieskompresowany plik WAV: ${audio} (${src})`);
    }
  }
}

if (errors.length > 0) {
  console.error('Błędy spójności zasobów:\n- ' + errors.join('\n- '));
  process.exit(1);
}

console.log(
  `OK: ${charImages.length} obrazów postaci, ${charAudios.length + trackAudios.length + lektorAudios.length} plików audio, sitemap zgodny.`
);
