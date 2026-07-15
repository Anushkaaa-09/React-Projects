import React from "react";

const Card = ({ elem }) => {
  const { author, download_url, url } = elem;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="group"
    >
      <div className="overflow-hidden rounded-xl h-44 w-44 sm:w-48 md:w-52">
        <img
          src={download_url}
          alt={author}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
        />
      </div>

      <h2 className="mt-2 text-lg font-semibold text-center">
        {author}
      </h2>
    </a>
  );
};

export default Card;