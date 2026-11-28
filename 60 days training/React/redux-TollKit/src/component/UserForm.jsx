import { createContext, useState } from "react"
import UserItem from "./UserItem";
import { Link } from 'react-router-dom';
import '../css/userForm.css'

export const shareData=createContext();

function UserForm() {

    const [id,setId]=useState("")
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");

    const [userData,setUserData]=useState(null);
    function addUser(event){
        event.preventDefault();

        const onadded={
            id:id,
            name:name,
            email:email
        };
        setUserData(onadded);

    }

    return (
        <>
        <button><Link to="UserList">User List</Link></button>

        
            <form action="" onSubmit={addUser} className="form">
                <label htmlFor="userId">UserId</label>
                <input id="userId" type="text" placeholder="Id" value={id} onChange={(event) => setId(event.target.value)} />

                <label htmlFor="name">Name</label>
                <input id="name" type="text" placeholder="Name" value={name} onChange={(event) => setName(event.target.value)} />

                <label htmlFor="email">Email</label>
                <input id="email" type="text" placeholder="Email" value={email} onChange={(event) => setEmail(event.target.value)} />

                <button type="submit"> Add User </button>
            </form>
             <shareData.Provider value={userData}>
        <UserItem/>
    </shareData.Provider>
        </>
    )
}

export default UserForm 