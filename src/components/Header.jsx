import React from 'react'
import "./styles/Header.css";
const Header = ({searchTerm,setSearchTerm,sortYear,setSortYear,darkMode,setDarkMode,sortRating,setSortRating}) => {
  return (
    <header>
        <div className="logo">
            <h1>Movie Mania</h1>
        </div>
        <div className="header-controls">
        </div>
        <input type="text" placeholder="Search movies..." value={searchTerm} onChange={(e)=>setSearchTerm(e.target.value)} />
        <select value={sortYear || ""} onChange={(e)=>setSortYear(e.target.value)}>
            <option value="">Sort By</option>
            <option value="asc">Rating</option>
            <option value="desc">Year</option>  
        </select>
        <select value={sortRating || ""} onChange={(e)=>setSortRating(e.target.value)}>
            <option value="">Sort Rating</option>
            <option value="asc">Ascending</option>
            <option value="desc">Descending</option>
        </select>
        <label> 
            <input type="checkbox"
             checked={darkMode} 
             onClick={(e)=>setDarkMode(!darkMode)} />
            DarkMode
        </label>
    </header>
  )
}

export default Header
