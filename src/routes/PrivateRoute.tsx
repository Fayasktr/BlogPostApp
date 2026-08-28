import {Navigate,Outlet} from "react-router-dom";
import {useAuth} from "../context/AuthContext";

export function ProtectedRoute(){
    const {currentUser,loading}=useAuth();

    if(loading){
        return <div style={{ textAlign: "center", padding: "50px" }}>Loading...</div>;
    }
    
    if(!currentUser){
        return <Navigate to={"/login"} replace/>
    }

    return <Outlet />

}