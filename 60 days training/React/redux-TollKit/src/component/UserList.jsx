import { useEffect, useState } from "react"
import '../css/userList.css'
import SearchUser from "./SearchUser"
import { useDispatch } from "react-redux"
import {useSelector} from  "react-redux"
import { filterTask, removeTask } from "../store/taskSlice"

function UserList() {

    const [user, setUser] = useState([])
    const [searchName, setSearchName]=useState("");

    let dispatch=useDispatch();
    useEffect(()=>{
        dispatch(filterTask(searchName));
    },[searchName,dispatch])

    let filterUser=useSelector((state)=> {return state.task.filteredUser})
    useEffect(() => {
        
        setUser(filterUser)
    }, [])
    

    function deleteUser(id){

        dispatch(removeTask(id))
    }

    return (
        <>
            <SearchUser searchName={setSearchName}/>
            <div className="user-list">
            {!user?(<p>Loding...</p>):( filterUser.map((user) => (
                <div key={user.id}>
                    <h1>{user?.name}</h1>
                    <p>{user?.email}</p>
                    <button onClick={()=>deleteUser(user.id)}>Delete</button>


                </div>)

            ))}
        </div></>    
    );
}

export default UserList