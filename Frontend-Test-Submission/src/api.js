export async function createShortUrl(data) {
  try {
    const res = await fetch("http://localhost:5000/shorturls", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    return await res.json();
  } catch (err) {
    return { error: err.message };
  }
}
