import UserContext from './UserContext'
import { useContext } from 'react'

function Profile() {
    let user = useContext(UserContext)
    return (
        <div>
            <h1>{user.id}:- {user.name} : {user.role}</h1>
              
        </div>
    )
}

export default Profile
