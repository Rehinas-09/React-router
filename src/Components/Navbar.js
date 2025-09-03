import React from 'react'
import { NavLink} from 'react-router-dom'
import './Navbar.css'
function Navbar() {
    const NavLinkStyles=({isActive})=>{
        return{
            fontWeight:isActive?'bold':'normal',
            textDecoration:isActive?"none":"underline"
        }  

    } 
  return (
  <nav className='primary-nav'>
    <NavLink style={NavLinkStyles} to='/' >Home</NavLink>
    <NavLink style={NavLinkStyles} to='/about'>About</NavLink>
    <NavLink style={NavLinkStyles} to='/product'>Products</NavLink>
  </nav>
  ) 
} 
export default Navbar
  