import React, { useContext } from 'react'
import UserContext from '../context/UserContext'

function Profile() {
    const {user} = useContext(UserContext)
  return (
    <div>
        <p>{user?.username}</p>
        <p>{user?.password}</p>
    </div>
  )
}

export default Profile