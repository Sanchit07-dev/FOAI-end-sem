import axios from "axios";

// API endpoints
const NEWS_API_URL = "https://newsapi.org/v2";
const FALLBACK_NEWS_URL = "https://saurav.tech/NewsAPI/top-headlines/category/science/in.json";

export const getNews = async () => {
  const apiKey = import.meta.env.VITE_NEWS_API_KEY;
  try {
    if (apiKey) {
      const response = await axios.get(
        `${NEWS_API_URL}/top-headlines?category=science&language=en&apiKey=${apiKey}`
      );
      return response.data.articles;
    } else {
      const response = await axios.get(FALLBACK_NEWS_URL);
      return response.data.articles;
    }
  } catch (error) {
    console.warn("NewsAPI failed, trying fallback...", error);
    try {
      const response = await axios.get(FALLBACK_NEWS_URL);
      return response.data.articles;
    } catch (fallbackError) {
      console.error("Fallback news API also failed:", fallbackError);
      throw fallbackError;
    }
  }
};

export const askChatbot = async (prompt) => {
  const aiToken = import.meta.env.VITE_AI_TOKEN;
  if (!aiToken) {
    throw new Error("Missing VITE_AI_TOKEN in environment variables");
  }

  try {
    const response = await axios.post(
      "https://router.huggingface.co/v1/chat/completions",
      { 
        model: "meta-llama/Meta-Llama-3-8B-Instruct",
        messages: [{ role: "user", content: prompt }],
        max_tokens: 300
      },
      {
        headers: {
          Authorization: `Bearer ${aiToken}`,
          "Content-Type": "application/json",
        },
      }
    );
    return response.data.choices[0].message.content.trim();
  } catch (error) {
    console.error("Error connecting to AI:", error);
    throw error;
  }
};
