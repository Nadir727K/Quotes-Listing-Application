const BASE_URL = "https://api.freeapi.app/api/v1";

export const fetchQuotes = async (signal) => {
  const res = await fetch(`${BASE_URL}/public/quotes`, {
    signal,
  });

  if (!res.ok) {
    throw new Error("Failed to fetch quotes");
  }

  const data = await res.json();

  if (Array.isArray(data?.data?.data)) {
    return data.data.data;
  }

  throw new Error("Invalid API response structure");
};