import axios from "axios";

export const fetchNewsApi = async ({ query }) => {
  const response = await axios.get(
    `https://newsapi.org/v2/everything?q=${query}&apiKey=066cb01166db4342a265668a2801c384`
  );
  return response.data.articles;
};
