// "Build" : génére fichier dans build/
const fs = require('fs');
const path = require('path');

const outDir = path.join(__dirname, '..', 'build');
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'version.txt'), new Date().toISOString() + '\n');
console.log('Build OK -> build/version.txt');
