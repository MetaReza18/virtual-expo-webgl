export default async function handler(req, res) {
  // 
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  // 
  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method Not Allowed" });
  }

  try {
    const { email, booth, like } = req.body;

    if (!email || !booth || like === undefined) {
      return res.status(400).json({
        status: "error",
        message: "Missing required fields"
      });
    }

    const GOOGLE_SCRIPT_URL = process.env.GOOGLE_SCRIPT_URL;

    if (!GOOGLE_SCRIPT_URL) {
      return res.status(500).json({
        status: "error",
        message: "Google Script URL not set"
      });
    }

    const response = await fetch(GOOGLE_SCRIPT_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded"
      },
      body: new URLSearchParams({ email, booth, like }).toString()
    });

    const text = await response.text();
    return res.status(200).send(text);

  } catch (err) {
    return res.status(500).json({
      status: "error",
      message: String(err)
    });
  }
}
