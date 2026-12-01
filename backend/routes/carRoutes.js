const express = require('express');
const multer = require('multer');
const path = require('path');
const crypto = require('crypto');
const {
  getCars,
  getCar,
  createCar,
  updateCar,
  deleteCar
} = require('../controllers/carController');

const router = express.Router();
const uploadsPath = path.join(__dirname, '..', 'uploads');
const storage = multer.diskStorage({
  destination: (req, file, callback) => callback(null, uploadsPath),
  filename: (req, file, callback) => {
    const extension = path.extname(file.originalname).toLowerCase();
    callback(null, `${crypto.randomUUID()}${extension}`);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, callback) => {
    if (!file.mimetype.startsWith('image/')) {
      return callback(new Error('Only image files are allowed'));
    }
    callback(null, true);
  }
});

router.route('/').get(getCars).post(upload.single('image'), createCar);
router
  .route('/:id')
  .get(getCar)
  .put(upload.single('image'), updateCar)
  .delete(deleteCar);

module.exports = router;
