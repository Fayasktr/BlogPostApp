import { createUserWithEmailAndPassword, signInWithEmailAndPassword, updateProfile } from "firebase/auth";
import { auth } from "./firebase";

export async function createUser(name: string, email: string, password: string, confirmPass: string) {
    try {
        if (password != confirmPass) {
            return { success: false, message: "password and confirm pass is not matching" };
        }
        console.log(email, password, confirmPass)
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        if (userCredential.user) {
            await updateProfile(userCredential.user, { displayName: name });
            await userCredential.user.reload();
        }
        console.log(userCredential.user);
        return {success:true,message:"account created successfully"};
    } catch (e: any) {
        console.log("we get errors:", e)
        if (e.code == "auth/email-already-in-use") {
            console.log("Email already registred");
            return { success: false, message: "Email already registred" };
        }else{
            return { success: false, message: e.message || "Failed to create account" };
        }
    }
}


export async function loginUser(email: string, password: string) {
    try {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        console.log(userCredential.user);
        if (!userCredential.user) {
            throw Error("user not sign up, please sign up first.")
        }
        return { success: true, message: "user logged in" };
    } catch (e: any) {
        return { success: false, message: "creadential issue, please check" };
    }
}