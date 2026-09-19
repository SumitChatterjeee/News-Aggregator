const API_KEY = import.meta.env.VITE_NEWS_API_KEY;

const NewsService = async (
  category = "sports",
  page = 1,
  searchQuery = ""
) => {
  try {
    let url = `https://newsapi.org/v2/top-headlines?country=us&category=${category}&page=${page}&apiKey=${API_KEY}`;
    
    if (searchQuery && searchQuery.trim() !== "") {
      url = `https://newsapi.org/v2/everything?q=${encodeURIComponent(searchQuery)}&page=${page}&apiKey=${API_KEY}`;
    }

    const response = await fetch(url);
    const data = await response.json();
    console.log(data);
    return data.articles;
  } catch (error) {
    console.log(error);
    return [];
  }
};
export default NewsService;