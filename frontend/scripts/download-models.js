const https = require('https');
const fs = require('fs');
const path = require('path');

const modelsUrl = 'https://raw.githubusercontent.com/justadudewhohacks/face-api.js/master/weights/';
const modelsDir = path.join(__dirname, '../public/models');

const filesToDownload = [
  'tiny_face_detector_model-weights_manifest.json',
  'tiny_face_detector_model-shard1',
  'face_expression_model-weights_manifest.json',
  'face_expression_model-shard1'
];

if (!fs.existsSync(modelsDir)) {
  fs.mkdirSync(modelsDir, { recursive: true });
}

function downloadFile(url, dest) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(dest);
    https.get(url, (response) => {
      if (response.statusCode === 200) {
        response.pipe(file);
        file.on('finish', () => {
          file.close(resolve);
        });
      } else if (response.statusCode === 302 || response.statusCode === 301) {
        downloadFile(response.headers.location, dest).then(resolve).catch(reject);
      } else {
        fs.unlink(dest, () => reject(`Server responded with ${response.statusCode}: ${response.statusMessage}`));
      }
    }).on('error', (err) => {
      fs.unlink(dest, () => reject(err.message));
    });
  });
}

async function downloadModels() {
  console.log('Downloading face-api.js models...');
  for (const file of filesToDownload) {
    const dest = path.join(modelsDir, file);
    if (fs.existsSync(dest)) {
      console.log(`Already exists: ${file}`);
      continue;
    }
    console.log(`Downloading ${file}...`);
    try {
      await downloadFile(modelsUrl + file, dest);
      console.log(`Successfully downloaded ${file}`);
    } catch (e) {
      console.error(`Failed to download ${file}:`, e);
    }
  }
  console.log('All downloads completed!');
}

downloadModels();
