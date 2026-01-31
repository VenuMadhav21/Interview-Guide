const router = require('express').Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Ensure uploads directory exists
const uploadDir = path.join(__dirname, '../../uploads');
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
        cb(null, req.body.username ? `${req.body.username}-${Date.now()}${path.extname(file.originalname)}` : `${Date.now()}-${file.originalname}`);
    },
});

const upload = multer({ storage: storage });

router.post('/', upload.single('resume'), (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'No file uploaded' });
        }
        // Return file path
        res.status(200).json({
            message: 'File uploaded successfully',
            filePath: req.file.path,
            filename: req.file.filename
        });
    } catch (err) {
        res.status(500).json(err);
    }
});

module.exports = router;
