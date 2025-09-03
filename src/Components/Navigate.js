import React from 'react'
import { useNavigate } from 'react-router-dom'
function Navigate() {
    const navigate=useNavigate()
  return (
    <div>
      <button onClick={()=>navigate('/contact')}>Contact</button>
      <button onClick={()=>navigate('/')}>Home</button>
    </div>
  )
}

export default Navigate
