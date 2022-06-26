/* eslint-disable require-jsdoc */
const express = require('express');
const Jimp = require('jimp');
const multer = require('multer');
const { checkFont } = require('./libs/checkFont');
const app = express();

app.use(express.json());

const uploads = multer({
  fileFilter(req, file, cb) {
    if (!file.originalname.match(/\.(jpg|jpeg|png)$/)) {
      return cb(new Error('Please upload an image'));
    }

    cb(undefined, true);
  },
});

app.get('/', uploads.single('backdrop'), (request, response) => {
  if (
    request.file &&
    request.body.quote &&
    request.body.textX &&
    request.body.textSize
  ) {
    Jimp.read(request.file.buffer, async (err, lenna) => {
      if (err) return response.status(400).json({ error: 'Bad Request' });
      try {
        lenna
          .resize(Number(request.body.width), Number(request.body.height))
          .quality(100);

        Jimp.loadFont(checkFont(request))
          .then((font) => {
            lenna.print(
              font,
              request.body.width / 2 - request.body.textX,
              request.body.height / 2,
              {
                text: request.body.quote,
                alignmentX: Jimp.VERTICAL_ALIGN_MIDDLE,
                alignmentY: Jimp.VERTICAL_ALIGN_TOP,
              },
              Number(request.body.width / 2),
              Number(request.body.height / 2)
            );
            return lenna;
          })
          .then((lenna) => {
            lenna.getBase64(Jimp.MIME_JPEG, (err, src) => {
              if (err) throw err;
              response.send(src);
            });
          });
      } catch {
        response.status(400).json({ error: 'Bad Request' });
      }
    });
  } else {
    response.status(400).json({
      error: 'Bad Request',
    });
  }
});

app.listen(8080, () => {
  console.log(`server running on port localhost:8080`);
});
