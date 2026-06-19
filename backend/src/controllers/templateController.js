const Template = require("../models/templateModel");

// ==========================================
// CREATE TEMPLATE
// ==========================================

const createTemplate = async (req, res) => {
  try {
    const { name, contactAccount } = req.body;

    // Check if name was provided
    if (!name) {
      return res.status(400).json({
        success: false,
        message: "Template name is required.",
      });
    }

    // Check if template already exists
    const existingTemplate = await Template.findOne({ name });

    if (existingTemplate) {
      return res.status(400).json({
        success: false,
        message: "Template already exists.",
      });
    }

    // Create template
    const template = await Template.create({
      name,
      contactAccount,
    });

    res.status(201).json({
      success: true,
      message: "Template created successfully.",
      data: template,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================================
// GET ALL TEMPLATES
// ==========================================

const getTemplates = async (req, res) => {
  try {
    const templates = await Template.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: templates.length,
      data: templates,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createTemplate,
  getTemplates,
};