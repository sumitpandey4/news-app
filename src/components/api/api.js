// api.js

export const fetchNewsApi = async ({ query }) => {
  const API_KEY = "066cb01166db4342a265668a2801c384"; // Your Key
  
  // The actual NewsAPI URL
  const targetUrl = `https://newsapi.org/v2/everything?q=${query || 'latest'}&apiKey=${API_KEY}`;
  
  // The Proxy Prefix
  const proxyPrefix = "https://corsproxy.io/?";
  
  // Combine them
  const finalUrl = proxyPrefix + encodeURIComponent(targetUrl);

  try {
    const response = await fetch(finalUrl);
    if (!response.ok) throw new Error("Network response was not ok");
    const data = await response.json();
    return data.articles;
  } catch (error) {
    console.error("Fetch error:", error);
    throw error;
  }
};