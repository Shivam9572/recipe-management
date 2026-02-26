import multer from "multer";

const upload=multer({limits: {
    fileSize: 100 * 1024 * 1024 // 100MB limit
  }});
  export default (req, res, next) => {
    upload.single("image")(req, res, function (err) {
      if (err) {
        return res.status(400).json({
          message: err.message,
        });
      }
      next();
    });
  }

