import React, { useContext } from 'react'
import UserContext from '../context/UserContext'

function Profile() {
    const {user} = useContext(UserContext)
  return (
    <div>
        <p>{user?.username}</p>
    </div>
  )
}

export default Profile