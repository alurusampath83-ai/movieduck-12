import { useEffect,useState } from "react";

import Footer from "./components/footer";
import Header from "./components/Header";
import Moviegrid  from "./components/Moviegrid";
import { BrowserRouter as Router,Routes, Route,Link}from "react-router-dom"
import Watchlist from "./components/Watchlist";



function App() {
   
const[movies,setmovies]=useState([]);
let [watchlist, setWatchlist] =useState([]);

let toggleWatchList = (movieid)=>{
  setWatchlist((prev) =>
    prev.includes(movieid)
  ? prev.filter((id) => id !== movieid)
  : [...prev, movieid],
);
};
useEffect(()=> {

  fetch("movies.json")
  .then((res)=> res.json())
  .then((data) => setmovies(data));
}, [movies]);
  return (
    <>
    <div className="App">
      <div className="container">
        <Header/>
        <Router>
          <nav>
            <ul>
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/watchlist">WatchList</Link>
              </li>
            </ul>
          </nav>
          <Routes>
            <Route
            path="/"
            element={
             <Moviegrid movies={movies}
             watchlist={watchlist}
            toggleWatchList={toggleWatchList}
          />
          }

           ></Route> 
           <Route
           path="/watchlist"
           element={
            <Watchlist
            movies={movies}
            watchlist={watchlist}
            toggleWatchList={toggleWatchList}
            />
           }
           ></Route>
           </Routes>
           </Router>

      </div>
    </div>

      
      <Footer/>

    </>
  );
}

export default App
