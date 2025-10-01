const fs = require("fs");
const https = require("https");
const path = require("path");

// Folder where images will be saved
const folder = path.join(__dirname, "public", "images");

// Make folder if it doesn't exist
if (!fs.existsSync(folder)) {
  fs.mkdirSync(folder, { recursive: true });
}

function downloadImage(url, filename) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(path.join(folder, filename));
    https.get(url, (response) => {
      response.pipe(file);
      file.on("finish", () => {
        file.close(resolve);
      });
    }).on("error", (err) => {
      fs.unlinkSync(path.join(folder, filename));
      reject(err);
    });
  });
}

async function downloadAll() {
  console.log("Starting download of 30 images...");
  for (let i = 1; i <= 30; i++) {
    const url = `https://picsum.photos/200/300?random=${i}`;
    const filename = `movie${i}.jpg`;
    await downloadImage(url, filename);
    console.log(`Downloaded ${filename}`);
  }
  console.log("All images downloaded to public/images!");
}

downloadAll().catch(console.error);
