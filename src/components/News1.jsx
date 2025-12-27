import React from "react";

function News1({ news }) {
  return (
    <>
      <div className="card bg-base-300 w-96 shadow-sm">
        <figure>
          <img src={news.urlToImage} alt={news.author} />
        </figure>
        <div className="card-body">
          <h2 className="card-title ">{news.title}</h2>
          <p>{news.description}</p>
          <div className="card-actions justify-end">
            <button
              className="btn badge badge-outline "
              onClick={() =>
                window.open(news.url, "_blank", "noopener,noreferrer")
              }
            >
              Read More
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default News1;
