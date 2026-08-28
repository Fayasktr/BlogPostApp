import {useAuth} from "../context/AuthContext";
import {Navigate,Outlet} from "react-router-dom";

export function PublicRoute(){
    const {currentUser,loading}=useAuth();

    if (loading) {
        return <div style={{ textAlign: "center", padding: "50px" }}>Loading...</div>;
    }

    if(currentUser){
        return <Navigate to={"/blogs"} replace/>
    }
    
    return <Outlet />
}