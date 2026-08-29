import { collection, getDocs, orderBy, query,where, addDoc, onSnapshot, deleteDoc ,doc, getDoc,updateDoc} from "firebase/firestore";
import { db } from "./firebase";
import type { Blog } from "../types/blogs";

export async function getAllBlogs(): Promise<Blog[]> {
    try {
        const blogsRef = collection(db, "blogs");
        const q = query(blogsRef, orderBy("createdAt", "desc"));
        const querySnapshot = await getDocs(q);
        const blogs: Blog[] = [];

        querySnapshot.forEach((doc) => {
            blogs.push({
                id: doc.id,
                ...doc.data()
            } as Blog);
        });

        return blogs;
    } catch (error) {
        console.error("Error fetching sorted blogs, trying fallback:", error);
        try {
            const blogsRef = collection(db, "blogs");
            const querySnapshot = await getDocs(blogsRef);
            const blogs: Blog[] = [];
            querySnapshot.forEach((doc) => {
                blogs.push({
                    id: doc.id,
                    ...doc.data()
                } as Blog);
            });
            return blogs;
        } catch (fallbackError) {
            console.error("Failed to fetch blogs:", fallbackError);
            return [];
        }
    }
}

export async function getUserBlogs(userId:string): Promise<Blog[]> {
    try{
        const blogsRef=collection(db,"blogs");
        const q=query(blogsRef,where("authorId","==",userId));

        const querySnapshot=await getDocs(q);
        const userBlogs:Blog[]=[];
        querySnapshot.forEach((doc)=>{
            userBlogs.push({
                id:doc.id,
                ...doc.data()
            } as Blog);
        });
        return userBlogs;
    }catch(e){
        console.error("Error fetching user blogs:", e);
        return [];
    }
}

export async function  createBlog(blogData:Omit<Blog,"id">) {
    try{
        const docRef= await addDoc(collection(db,"blogs"),{
            title: blogData.title,
            category: blogData.category,
            content: blogData.content,
            authorId: blogData.authorId,
            authorName: blogData.authorName,
            createdAt: new Date().toISOString(),
        })
        return {success:true,id:docRef.id};
    }catch(error:any){
        return {success:false,message:error.message}
    }
}

export async function deleteBlog(blogId:string) {
    try{
        await deleteDoc(doc(db,"blogs",blogId));
        return {success:true};
    }catch(error:any){
        return {success:false,message:error.message||"Failed to delete blog"};
    }
}


export async function getBlogById(blogId: string): Promise<Blog | null> {
  try {
    const docRef = doc(db, "blogs", blogId);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() } as Blog;
    }
    return null;
  } catch (error) {
    console.error("Error fetching blog:", error);
    return null;
  }
}

export async function updateBlog(blogId: string, updatedData: Partial<Blog>) {
  try {
    const docRef = doc(db, "blogs", blogId);
    await updateDoc(docRef, {
      ...updatedData,
      updatedAt: new Date().toISOString(),
    });
    return { success: true };
  } catch (error: any) {
    console.error("Error updating blog:", error);
    return { success: false, message: error.message || "Failed to update blog" };
  }
}


export function subscribeToBlogs(callback: (blogs: Blog[]) => void) {
  const blogsRef = collection(db, "blogs");
  const q = query(blogsRef, orderBy("createdAt", "desc"));
  return onSnapshot(q, (snapshot) => {
    const blogs: Blog[] = [];
    snapshot.forEach((doc) => {
      blogs.push({ id: doc.id, ...doc.data() } as Blog);
    });
    callback(blogs);
  });
}
