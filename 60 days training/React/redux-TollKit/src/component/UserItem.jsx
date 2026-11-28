import { useContext, useEffect } from "react";
import { shareData } from "./UserForm";
import { useDispatch } from "react-redux"
import {addTask} from "../store/taskSlice"
function UserItem() {
    const getUserData = useContext(shareData);

    let dispatch=useDispatch();
    useEffect(() => {
        if (getUserData) {
            dispatch(addTask(getUserData))
            
        }
    }, [getUserData]);

    return (
        <div></div>
    );
}
export default UserItem