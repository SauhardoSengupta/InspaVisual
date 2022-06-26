const Jimp = require('jimp');

const checkFont = ({ body }) => {
  try {
    if (body.textSize === 'small') {
      return Jimp.FONT_SANS_16_WHITE;
    }
    if (body.textSize === 'medium') {
      return Jimp.FONT_SANS_32_WHITE;
    }

    if (body.textSize === 'large') {
      return Jimp.FONT_SANS_128_WHITE;
    } else {
      return Jimp.FONT_SANS_16_WHITE;
    }
  } catch {
    throw new Error('Bad Request');
  }
};
exports.checkFont = checkFont;
