const STORAGE_KEY = "savedArticles";

export const getItems = async () => {
  return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
};

export const saveArticle = async (article) => {
  const articles = await getItems();

  const newArticle = {
    ...article,
    _id: crypto.randomUUID(),
  };

  localStorage.setItem(STORAGE_KEY, JSON.stringify([...articles, newArticle]));

  return newArticle;
};

export const deleteArticle = async (articleId) => {
  const articles = await getItems();

  const updatedArticles = articles.filter(
    (article) => article._id !== articleId,
  );

  localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedArticles));

  return { message: "Article deleted" };
};
