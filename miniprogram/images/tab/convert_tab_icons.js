const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const pairs = [
  ['home-gray.svg', 'home.png'],
  ['home-blue.svg', 'home_active.png'],
  ['params-gray.svg', 'params.png'],
  ['params-blue.svg', 'params_active.png'],
  ['entry-gray.svg', 'input.png'],
  ['entry-blue.svg', 'input_active.png'],
  ['result-gray.svg', 'result.png'],
  ['result-blue.svg', 'result_active.png'],
  ['scenario-gray.svg', 'scenario.png'],
  ['scenario-blue.svg', 'scenario_active.png'],
];

async function run() {
  for (const [src, dst] of pairs) {
    const inputPath = path.resolve(__dirname, src);
    const outputPath = path.resolve(__dirname, dst);
    const input = fs.readFileSync(inputPath);
    await sharp(input, { density: 300 })
      .resize(81, 81)
      .png({ quality: 90 })
      .toFile(outputPath);
    console.log('Wrote', path.basename(outputPath));
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
