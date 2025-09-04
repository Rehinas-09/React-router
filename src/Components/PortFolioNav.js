import React from 'react'
import { Link } from 'react-router-dom'
import  './PortFolio.css'
function PortFolioNav() {
  return (
    <div> 
      <nav>  
        
        <p className='name' >Rehinas</p>
        <div>
        <Link to="/about" className='about'>About</Link>
        <Link to="/" className='about'>Home</Link>
        </div> 
      </nav> 

    </div>
  )   
} 

export default PortFolioNav 
