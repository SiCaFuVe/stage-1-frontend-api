const BASE_URL = import.meta.env.PROD
  ? "https://news-api-proxy.up.railway.app/news/v2/everything"
  : "https://newsapi.org/v2/everything";

export const getNews = (query, apiKey) => {
  const today = new Date();
  const sevenDaysAgo = new Date(today);

  sevenDaysAgo.setDate(today.getDate() - 7);

  const params = new URLSearchParams({
    q: query,
    apiKey: apiKey,
    from: sevenDaysAgo.toISOString().split("T")[0],
    to: today.toISOString().split("T")[0],
    pageSize: "100",
  });

  return fetch(`${BASE_URL}?${params.toString()}`).then((response) => {
    if (!response.ok) {
      return Promise.reject(new Error(`Error: ${response.status}`));
    }

    return response.json();
  });
};
