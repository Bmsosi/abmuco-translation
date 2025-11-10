import { useState } from "react";
import { translateText } from "../Api";

function TranslationForm() {
  const [text, setText] = useState("");
  const [language, setLanguage] = useState("es");
  const [result, setResult] = useState("");

  const handleTranslate = async () => {
    try {
      const data = await translateText(text, language);
      setResult(data.translated);
    } catch (err) {
      setResult("Error: " + err.message);
    }
  };

  return (
    <div>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter text"
      />
      <select value={language} onChange={(e) => setLanguage(e.target.value)}>
        <option value="es">Spanish</option>
        <option value="fr">French</option>
        <option value="de">German</option>
      </select>
      <button onClick={handleTranslate}>Translate</button>
      <p>Result: {result}</p>
    </div>
  );
}

export default TranslationForm;
