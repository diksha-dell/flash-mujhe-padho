module.exports = async (req, res) => {
  if (req.method !== "POST") return res.status(405).json({ error: { message: "Use POST" } });
  const r = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-lite-latest:generateContent", {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-goog-api-key": process.env.GEMINI_API_KEY },
    body: JSON.stringify({
      contents: [{ parts: req.body.parts }],
      generationConfig: { responseMimeType: "application/json" }
    })
  });
  res.status(r.status).json(await r.json());
};