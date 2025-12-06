
import { 
    signInWithEmailAndPassword, 
    createUserWithEmailAndPassword,
    signOut,
    sendEmailVerification 
} from "firebase/auth";


import { auth, db } from "../firebase"; 


import { collection, addDoc, query, where, getDocs } from "firebase/firestore";



export const logInWithEmailAndPassword = async (email, password) => {
    try {
        await signInWithEmailAndPassword(auth, email, password);
        return true;
    } catch (err) {
        console.error(err);
        return false;
    }
};


export const registerWithEmailAndPassword = async (name, email, password) => {
    try {
        const res = await createUserWithEmailAndPassword(auth, email, password);
        const user = res.user;

        
        await sendEmailVerification(user); 

      
        await addDoc(collection(db, "users"), {
            uid: user.uid,
            name: name,
            email: user.email,
            authProvider: "local",
        });
        return true;
    } catch (err) {
        console.error(err);
        return false;
    }
};


/*export const logout = () => {
    signOut(auth);
};*/
export const logout = async () => {
    try {
        await signOut(auth); // فقط قم بتسجيل الخروج من Firebase
        // لا تضع هنا أي دالة navigate!
    } catch (error) {
        console.error("Error during logout:", error);
    }
};


export const getUserName = async (user) => {
    const querySnapshot = await getDocs(query(collection(db, "users"), where("uid", "==", user.uid)));
    return querySnapshot.docs[0].data()?.name;
}


