import { Routes, Route } from "react-router-dom";
import { Login, SignUp } from "./pages/Login";
import Blogs from "./pages/Blogs";
import MyBlogs from "./pages/MyBlogs";
import BlogsEditor from "./pages/BlogsEditor";
import NotFound from "./pages/NotFound";
import {ProtectedRoute} from "./routes/PrivateRoute"
import {PublicRoute} from "./routes/PublicRoute"

function App() {
  return (
    <Routes>
      <Route element={<PublicRoute/>}>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
      </Route>

      <Route element={<ProtectedRoute/>}>
        <Route path="/blogs" element={<Blogs />} />
        <Route path="/myblogs" element={<MyBlogs />} />
        <Route path="/blogs-editor" element={<BlogsEditor />} />
        <Route path="/blogs-editor/:id" element={<BlogsEditor />} />
      </Route>
        

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;
