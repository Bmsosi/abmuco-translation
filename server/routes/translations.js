const express = require("express");
const router = express.Router();
const translationService = require("../services/translationService");

// Test route
router.get("/test", (req, res) => {
  res.json({ message: "Translations route works!" });
});

// GET all translations
router.get("/", async (req, res) => {
  try {
    const translations = await translationService.getAllTranslations();
    res.json(translations);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST a new translation
router.post("/", async (req, res) => {
  const { original, translated, language } = req.body;
  if (!original || !translated || !language) {
    return res.status(400).json({ error: "Missing required fields" });
  }
  try {
    const newTranslation = await translationService.createTranslation(
      original,
      translated,
      language
    );
    res.status(201).json(newTranslation);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
