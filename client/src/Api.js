const API_URL = "http://localhost:5000/api";

export async function translateText(text) {
  const response = await fetch(`${API_URL}/translations`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text }),
  });
  if (!response.ok) throw new Error("Failed to translate");
  return response.json();
}
