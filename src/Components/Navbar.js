import React from 'react'
import {NavLink} from 'react-router-dom'
function Navbar() {
    const navLinkStyle=({isActive})=>{
      return{
        fontWeight:isActive?"bold":"normal",
        textDecoration:isActive?"none":"underline"
      }   
    } 
  return (
    <div> 
      <NavLink to='/' style={navLinkStyle}>Home</NavLink>
      <NavLink to='/about' style={navLinkStyle}>About</NavLink>
    </div>
  ) 
}   

export default Navbar 
 