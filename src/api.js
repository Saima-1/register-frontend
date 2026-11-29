// Backend address. Locally it is http://localhost:5000, on Vercel it comes from VITE_API_URL.
const API = (import.meta.env.VITE_API_URL || "http://localhost:5000").replace(/\/$/, "");

export async function registerUser(data) {
  let res;
  try {
    res = await fetch(`${API}/api/users/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
  } catch {
    const err = new Error("Cannot reach the server. Check your connection and try again.");
    err.fields = {};
    throw err;
  }

  const json = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(json.message || "Something went wrong. Please try again.");
    err.fields = json.errors || {};
    throw err;
  }
  return json;
}

export async function getMemberCount() {
  try {
    const res = await fetch(`${API}/api/users/count`);
    const json = await res.json();
    return json.success ? json.count : null;
  } catch {
    return null;
  }
}
