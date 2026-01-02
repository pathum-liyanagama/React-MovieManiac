import React, { useEffect, useState } from "react";
import _ from "lodash";

import "./MovieList.css";

import MovieCard from "./MovieCard";

const MovieList = ({ type, title, emoji }) => {
  const [movies, setMovies] = useState([]);
  const [filteredMovies, setFilteredMovies] = useState([]);
  const [minRating, setMinRating] = useState(0);
  const ratings = [8, 7, 6];
  const [sort, setSort] = useState({
    by: "default",
    order: "asc",
  });
  const tmdbApiKey = import.meta.env.VITE_TMDB_API_KEY;

  useEffect(() => {
    const options = {
      method: "GET",
      headers: {
        accept: "application/json",
        Authorization: tmdbApiKey,
      },
    };

    fetch(
      `https://api.themoviedb.org/3/movie/popular?language=en-US&page=1${type}`,
      options
    )
      .then((res) => res.json())
      .then((res) => {
        setMovies(res.results);
        setFilteredMovies(res.results);
      })
      .catch((err) => console.error(err));
  }, []);

  useEffect(() => {
    if (sort.by !== "'default") {
      const sortedMovies = _.orderBy(filteredMovies, [sort.by], [sort.order]);
      setFilteredMovies(sortedMovies);
    }
  }, [sort]);

  const handleRatingChange = (newRating) => {
    if (newRating === minRating) {
      setMinRating(0);
      setFilteredMovies(movies);
    } else {
      setMinRating(newRating);
      const newFilteredMovies = movies.filter(
        (movie) => movie.vote_average >= newRating
      );
      setFilteredMovies(newFilteredMovies);
    }
  };

  const handleSort = (e) => {
    const { name, value } = e.target;

    setSort((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <section className="movie_list" id={type}>
      <header className="align_center movie_list_header">
        <h2 className="align_center movie_list_heading">
          {title}{" "}
          <img src={emoji} alt={`${emoji} emoji`} className="navbar_emoji" />
        </h2>
        <div className="align_center movie_list_fs">
          <ul className="align_center movie_filter">
            {ratings.map((rating) => (
              <li
                key={rating}
                className={
                  minRating === rating
                    ? "movie_filter_item active"
                    : "movie_filter_item"
                }
                onClick={() => handleRatingChange(rating)}
              >
                {rating}+ Star
              </li>
            ))}
          </ul>

          <select
            name="by"
            id=""
            className="movie_sorting"
            onChange={handleSort}
            value={sort.by}
          >
            <option value="default">SortBy</option>
            <option value="release_date">Date</option>
            <option value="vote_average">Rating</option>
          </select>
          <select
            name="order"
            id=""
            className="movie_sorting"
            onChange={handleSort}
            value={sort.order}
          >
            <option value="asc">Ascending</option>
            <option value="desc">Descending</option>
          </select>
        </div>
      </header>

      <div className="movie_cards">
        {filteredMovies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </section>
  );
};

export default MovieList;
