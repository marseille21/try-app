 import { useState, useEffect } from "react";

export default function App() {
  const [movies, setMovies] = useState([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [current, setCurrent] = useState(0);

  const API_KEY = "75540812331c131755780ff7492fc5f2";
  const BASE_URL = "https://api.themoviedb.org/3";
  const IMG = "https://image.tmdb.org/t/p/w500";

  useEffect(() => {
    fetchPopularMovies();
  }, []);

  const fetchPopularMovies = async () => {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch(
        `${BASE_URL}/movie/popular?api_key=${API_KEY}`
      );
      const data = await res.json();
      setMovies(data.results);
    } catch (error) {
      setError("Failed to fetch movies");
    } finally {
      setLoading(false);
    }
  };

  const searchMovies = async (query) => {
    if (!query) return;

    setLoading(true);
    setError(null);

    try {
      const res = await fetch(
        `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${query}`
      );
      const data = await res.json();
      setMovies(data.results);
    } catch (error) {
      setError("Failed to fetch movies");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    searchMovies(query);
  };
  useEffect(() => {
  if (movies.length === 0) return;

  const interval = setInterval(() => {
    setCurrent((prev) => (prev + 1) % movies.length);
  }, 4000);

  return () => clearInterval(interval);
}, [movies]);

  
     return (
  <div className="bg-black min-h-screen text-white">

    {/* 🔥 HERO SLIDER */}
    {movies.length > 0 && (
      <div className=" relative h-[70vh] w-full overflow-hidden">

        {/* Blur Background */}
        <div
          className="absolute inset-0 bg-cover bg-center scale-110 transition-all duration-700"
          style={{
            backgroundImage: `url(https://image.tmdb.org/t/p/original${movies[current].backdrop_path})`,
          }}
        ></div>

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/50 to-transparent"></div>

        {/* Content */}
        <div className="relative z-10 flex items-center h-full px-10">
          <div>
            <h1 className="text-5xl font-bold mb-4">
              {movies[current].title}
            </h1>
            <p className="max-w-xl text-gray-300 mb-4">
              {movies[current].overview?.slice(0, 120)}...
            </p>
            <button className="bg-red-600 px-6 py-2 rounded-lg hover:bg-red-700">
              ▶ Play
            </button>
          </div>
        </div>
      </div>
    )}

    {/* 🔍 SEARCH */}
    <h1 className="text-3xl font-bold text-center text-gray-300 py-6">
      Movie App
    </h1>

    <form onSubmit={handleSubmit} className="flex justify-center my-6">
      <div className="flex items-center bg-gray-800 border border-gray-600 rounded-2xl px-4 py-2 shadow-lg focus-within:ring-2 focus-within:ring-blue-500 transition">
        <input
          type="text"
          value={query}
          placeholder="Search movies..."
          className="bg-transparent outline-none text-white px-4 w-72 placeholder-gray-400"
          onChange={(e) => setQuery(e.target.value)}
        />
        <button
          type="submit"
          className="bg-blue-600 px-4 py-2 rounded-xl hover:bg-blue-700"
        >
          Search
        </button>
      </div>
    </form>

    {/* ⚠️ STATUS */}
    {loading && <p className="text-center">Loading...</p>}
    {error && <p className="text-center text-red-500">{error}</p>}

    {/* 🎬 MOVIE GRID */}
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 px-6 py-10">
      {movies.map((movie) => (
        <div
          key={movie.id}
          className="bg-gray-900 rounded-xl overflow-hidden shadow-lg hover:scale-105 transition duration-300"
        >
          <img
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt={movie.title}
            className="w-full h-72 object-cover"
          />

          <div className="p-3">
            <h3 className="text-sm font-semibold truncate">
              {movie.title}
            </h3>
            <p className="text-yellow-400 text-sm">
              ⭐ {movie.vote_average}
            </p>
          </div>
        </div>
      ))}
    </div>
  </div>
); 
  
}

