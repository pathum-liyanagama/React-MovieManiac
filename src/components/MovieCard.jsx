import React from "react";
import "./MovieCard.css";
import Star from "../assets/star.png";

const MovieCard = ({ movie }) => {
  const { id, title, overview, poster_path, release_date, vote_average } =
    movie;
  return (
    <a
      href={`https://www.themoviedb.org/movie/${id}`}
      target="_blank"
      className="movie_card"
    >
      <img src={`https://image.tmdb.org/t/p/w200${poster_path}`} className="" />
      <div className="movie_details">
        <h3 className="movie_details_heading">{title}</h3>
        <div className="align_center movie_date_rate">
          <p>{release_date}</p>
          <p className="align_center">
            {vote_average}{" "}
            <img src={Star} alt="rating icon" className="card_emoji" />
          </p>
        </div>
        <p className="movie_description">{overview.slice(0, 100) + "..."}</p>
      </div>
    </a>
  );
};

export default MovieCard;
