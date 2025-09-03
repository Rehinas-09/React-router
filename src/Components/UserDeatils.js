import React from 'react'
import { useParams } from 'react-router-dom'
function UserDeatils() {
   const params= useParams()
   const userId=params.userId
  return (
    <div> 
      User Deatils {userId}
    </div> 
  ) 
}

export default UserDeatils
