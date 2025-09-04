import React from 'react'
import './MovieStryle.css'
import { Link } from 'react-router-dom'
function MovieNavbar() {
  return (
    <div>
      <Link >Popular movies</Link>
      <p>MovieFlix</p>
      <div>
        <input type="text"></input>
        <button className="p-2">
     <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-gray-600" fill="#fff" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"></circle>
       <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
  </svg>
</button>

      </div>
      <div>
         profile 
      </div>
    </div> 
  )
}

export default MovieNavbar
