import React from "react";
import { logout } from "../Redux/Actions/authUser";
import authHeader from "../Services/auth-header";
import { useDispatch } from "react-redux";
import { useSelector } from 'react-redux';




export default function Logoutforbot(){
    const { user: currentUser } = useSelector((state) => state.AuthUserReducer);
    const dispatch=useDispatch()
    return(
    <>
        {dispatch(logout(currentUser.id))}
    </>
    );

}