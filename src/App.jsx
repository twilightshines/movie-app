import { useState } from "react"
import "./App.css"

const App = () => {
  const [search, setSearch] = useState("");
  const [result, setResult] = useState([]);
  const [err, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function searchMovie(e) {
    e.preventDefault();
    let api ="df69c34";
    let url = `https://www.omdbapi.com/?apikey=${api}&s=${encodeURIComponent(search)}`;
    try {
      setLoading(true);
      const res = await fetch(url);
      if (!res.ok) throw new Error("Movie not found");
      const data = await res.json();
      setResult(data.Search || []);
    }
    catch (err) { setError(err.message) }
    finally { setLoading(false) };
  }

  return (<>
    <div className="container">


      <h1>Movie Search App</h1>
      <form onSubmit={searchMovie}>
        <input type="search" value={search} onChange={(e) => setSearch(e.target.value)} />
        <button>Search</button>
      </form>
      <div className="movie-list">
          {result.map((val)=>(
            <div className="movie" key={val.imdbID}>
              <h3>{val.Title}</h3>
              <p>{val.Year}</p>
             <img src={val.Poster} alt={val.Title} />
             
               <hr />
            </div>
  ))}
      </div>

    </div>
  </>)
}
export default App