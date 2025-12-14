export async function askGemini(text, imageUrl) {
  try {
    const res = await fetch("http://localhost:8000/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text, imageUrl }) // text + optional image URL
    });

    const data = await res.json();
    return data.reply || "AI reply nahi mila";
  } catch (err) {
    console.error(err);
    return "AI error";
  }
}
