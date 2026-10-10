const BASE_URL = "https://newsapi.org/v2/everything";

export const getNews = (query, apiKey) => {
  return fetch(
    `${BASE_URL}?q=${encodeURIComponent(query)}&apiKey=${apiKey}`,
  ).then((response) => {
    if (!response.ok) {
      return Promise.reject(new Error(`Error: ${response.status}`));
    }

    return response.json();
  });
};
