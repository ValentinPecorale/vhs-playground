const { NodeIO } = require("@gltf-transform/core");
const fs = require("fs");
const path = require("path");

const SRC_GLB = path.join(__dirname, "..", "assets", "sony_vhs_tape.glb");
const NEW_JPG = path.join(__dirname, "..", "scratch_texture_new.jpg");
const OUT_GLB = path.join(__dirname, "..", "assets", "sony_vhs_tape.glb");
const BACKUP_GLB = path.join(__dirname, "..", "assets", "sony_vhs_tape.original.glb");

async function main() {
  if (!fs.existsSync(BACKUP_GLB)) {
    fs.copyFileSync(SRC_GLB, BACKUP_GLB);
    console.log("backed up original to", BACKUP_GLB);
  }

  const io = new NodeIO();
  const document = await io.read(BACKUP_GLB);
  const root = document.getRoot();
  const textures = root.listTextures();
  console.log(
    "textures:",
    textures.map((t) => t.getName())
  );

  const newImageData = fs.readFileSync(NEW_JPG);
  textures.forEach((tex) => {
    tex.setImage(newImageData);
    tex.setMimeType("image/jpeg");
  });

  await io.write(OUT_GLB, document);
  console.log("wrote updated GLB to", OUT_GLB);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
