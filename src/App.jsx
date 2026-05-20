import React,{useState,useEffect} from 'react';
import "./App.css";
import MovieCard from "./components/MovieCard";
import MovieModal from "./components/MovieModal";
import mockMovies from "./data/mockMovies";
import Header from "./components/Header";
const MOVIES_INITIAL = 20;
const MOVIES_PER_LOAD = 10;
const App = () => {
  const [movies, setMovies] = useState([]);
  const[visibleCount, setVisibleCount] = useState(MOVIES_INITIAL);
  const[modalMovie, setModalMovie] = useState(null);
  const[searchTerm,setSearchTerm]=useState("");
  const [sortYear,setSortYear]=useState(null);
  const[sortRating,setSortRating]=useState(null);
  const[darkMode,setDarkMode]=useState(false);
  
  console.log(darkMode);
  useEffect(() => {
    setMovies(mockMovies);
  }, []);
const handleLoadMore = () => {
  setVisibleCount((prevCount) => prevCount + MOVIES_PER_LOAD);
};
const filteredMovies =movies.filter((movie)=>
  movie.title.toLowerCase().includes(searchTerm.toLowerCase())
);
if(sortYear === "asc"){ 
  filteredMovies.sort((a,b)=>b.year - a.year);
}else if(sortYear === "desc"){ 
  filteredMovies.sort((a,b)=>b.year - a.year);
}
if(sortRating === "asc"){
  filteredMovies.sort((a,b)=>b.rating - a.rating);
}else if(sortRating === "desc"){
  filteredMovies.sort((a,b)=>b.rating - a.rating);
}

const displayMovies = filteredMovies.slice(0, visibleCount);

  return (
    <div className={darkMode ? "app dark" : "app"}>

      <Header searchTerm={searchTerm}
       setSearchTerm={setSearchTerm}
        sortYear={sortYear} setSortYear={setSortYear}
        sortRating={sortRating} setSortRating={setSortRating}
         darkMode={darkMode} setDarkMode={setDarkMode} />
      <div className="movie-list">
        {
        displayMovies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} openModal={setModalMovie} />
          
      ))}
      </div>
      {
        visibleCount < movies.length && (
          <div className="load-more-conatiner">
        <button onClick={handleLoadMore} className="load-more-btn" >Show more </button>
      </div>
     )}
     {
      modalMovie && <MovieModal movie={modalMovie} closeModal={() => setModalMovie(null)} />
     }
    </div>
  );
};

export default App
