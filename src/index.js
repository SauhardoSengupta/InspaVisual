const express = require('express');
const multer = require('multer');
const app = express();

app.use(express.json());

const uploads = multer({});

app.get('/', uploads.single('backdrop'), (request, response) => {
  if (
    request.file &&
    request.body.backdrop &&
    request.body.quote &&
    request.body.width &&
    request.body.height
  ) {
    response.status(200).json({
      message: 'Success',
    });
  }

  response.status(400).json({
    error: 'Bad Request',
  });
});

app.listen(8080, () => {
  console.log(`server running on port localhost:8080`);
});
