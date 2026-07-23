const sharp = require("sharp");
const path = require("path");

const RECT = { left: 1276, top: 305, width: 2036 - 1276, height: 2022 - 305 };
const SRC_LABEL = "C:\\Users\\valen\\Downloads\\Group 1S.png";
const ATLAS = path.join(__dirname, "..", "scratch_texture.jpg");
const OUT = path.join(__dirname, "..", "scratch_texture_new.jpg");

sharp(SRC_LABEL)
  .flip()
  .resize(RECT.width, RECT.height, { fit: "fill" })
  .toBuffer()
  .then((labelBuf) => {
    return sharp(ATLAS)
      .composite([{ input: labelBuf, left: RECT.left, top: RECT.top }])
      .jpeg({ quality: 92 })
      .toFile(OUT);
  })
  .then(() => console.log("composited texture saved to", OUT));
