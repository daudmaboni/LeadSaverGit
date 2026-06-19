const express = require("express");
const router = express.Router();

const {
  createTemplate,
  getTemplates,
} = require("../controllers/templateController");

// Create Template
router
  .route("/")
  .post(createTemplate)
  .get(getTemplates);

module.exports = router;