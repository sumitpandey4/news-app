import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchNews } from "../slice/newsslice";
import News1 from "./News1";

function News() {
  const dispatch = useDispatch();
  const { news, loading } = useSelector((state) => state.news);

  useEffect(() => {
    dispatch(fetchNews({ query: "latest" }));
  }, [dispatch]);

  if (loading) {
    return <p className="text-center mt-6">Loading news...</p>;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 bg-base-100">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
  {loading ? (
    <h1>Loading...</h1>
  ) : (
    Array.isArray(news) &&
    news.map((item, index) => (
      <News1 key={item.url || index} news={item} />
    ))
  )}
</div>
    </div>
  );
}

export default News;
