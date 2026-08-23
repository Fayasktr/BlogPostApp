import Blogs from "../pages/Blogs"
import {Routes,Route} from "react-router-dom";
import NotFound from "../pages/NotFound";
import MyBlogs from "../pages/MyBlogs";
import BlogsEditor from "../pages/BlogsEditor";
function PrivateRoutes() {
  return (
    <>
        <Routes>
            <Route path="/blogs" element={<Blogs/>}/>
            <Route path="/myblogs" element={<MyBlogs/>}/>
            <Route path="/blogs-editor" element={<BlogsEditor/>}/>
        </Routes>
        <Routes>
            <Route path="*" element={<NotFound/>}/>
        </Routes>
    </>
  )
}

export default PrivateRoutes