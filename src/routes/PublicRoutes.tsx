import NotFound from "../pages/NotFound";
import {Login,SignUp} from "./../pages/Login"
import {Routes,Route} from "react-router-dom"

function PublicRoutes() {
  return (
    <>
        <Routes>
            <Route path="/" element={<Login/>}/>
            <Route path="/login" element={<Login/>}/>
            <Route path="/signup" element={<SignUp/>}/>
        </Routes>
    </>
  )
}

export default PublicRoutes;