import { useSelector } from "react-redux";
import { RootState } from "../store";
import { Navigate, Outlet } from "react-router-dom";
import { useContext } from "react";
import { AppContext } from "../context/AppContext";

export default function ProtectedRoute(){
    // const token = useSelector((state:RootState) => state.auth.token)
    const appContext = useContext(AppContext)!;
    const {isUserLoggedIn} = appContext;
    return (
        isUserLoggedIn? <Outlet /> : <Navigate to='/login' />
    )

    
}