const { createClient } = require("@supabase/supabase-js");
require("dotenv").config();

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_KEY
);

// Fetch all translations
async function getAllTranslations() {
  const { data, error } = await supabase.from("translations").select("*");
  if (error) throw error;
  return data;
}

// Create a new translation
async function createTranslation(original, translated, language) {
  const { data, error } = await supabase
    .from("translations")
    .insert([{ original, translated, language }]);
  if (error) throw error;
  return data;
}

module.exports = {
  getAllTranslations,
  createTranslation,
};
