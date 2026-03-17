import { useState } from "react";
import  Moviecard from "./Moviecard";
 

function Moviegrid({movies,watchlist,toggleWatchList}){
    let[search, setsearch] =useState("");
    let[genre, setgenre] = useState("All");
    let[rating, setrating] = useState("All");

    
    let handelSearchChange =(e)=>{
        setsearch(e.target.value);
    }
    let handleGenreChange =(e)=>{
        setgenre(e.target.value);

    }
    let handleRatingChange =(e)=>{
        setrating(e.target.value);
    }
    let genreChangeMovies =(genre, movie)=>{
        return genre ==="All" ||movie.genre.toLowerCase()===genre.toLowerCase();
    }
    let ratingchangeMovies = (rating, movie)=>{
        if (rating=="All") return true;
        if (rating=="good") return movie.rating >8;
        if (rating=="okay") return movie.rating >5 && movie.rating <8;
        if (rating=="bad") return movie.rating <5;
    };


    
    let filteredMovie =(movie)=>{
        return movie.title.toLowerCase().includes(search.toLowerCase());

};

let finalfiltered =movies.filter((movie)=>{
return filteredMovie(movie) && genreChangeMovies(genre, movie)&&
ratingchangeMovies(rating, movie)
});

    return(
        

<>
<div className="container">
     <input type="text" name="search" id="search" value={search} className="search-input" onChange={handelSearchChange} />
    <div className="filter-bar">
    <div className="filter-slot">
        <label htmlFor="">genre</label>
        <select name="" id="" className="filter-dropdown" onChange={handleGenreChange}>
            <option value="All">all</option>
            <option value="drama">drama</option>
           <option value="horror">horror</option>
            <option value="action">action</option>
        </select>
    </div>
    <div className="filter-slot">
        <label htmlFor="">rating</label>
        <select name="" id="" className="filter-dropdown" onChange={handleRatingChange}>
            <option value="All">all</option>
            <option value="good">good</option>
           <option value="okay">okay</option>
            <option value="bad">bad</option>
        </select>
    </div>
</div>
</div>
 
  <div className="movies-grid">

    {finalfiltered.map((movie)=> {
    return <Moviecard movie = {movie} key={movie.id}
    toggleWatchList={toggleWatchList}
    iswatchlisted={watchlist.includes(movie.id)}
    />
     
    })}
    
</div>

</>
    );
}
export default Moviegrid;