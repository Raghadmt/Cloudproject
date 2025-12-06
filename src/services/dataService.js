import { 
    collection, 
    getDocs, 
    setDoc, 
    doc, 
    addDoc, 
    deleteDoc, 
    query, 
    where,
    // onSnapshot (يتم استخدامه مباشرة في ملف Dashboard.jsx)
} from "firebase/firestore";

import { db } from "../firebase";


// ===================================
// دوال المقررات (Courses CRUD)
// ===================================

// دالة القراءة (Read) - المستخدمة في Dashboard.jsx
// ملاحظة: هذه الدالة ستستخدم getDocs للقراءة لمرة واحدة. 
// سيستخدم ملف Dashboard.jsx دالة onSnapshot لتحقيق التزامن اللحظي.
export const getUserCourses = async (user) => {
    const querySnapshot = await getDocs(query(
        collection(db, "courses"), 
        where("users", "array-contains", user.email)
    ));
    
    let accessibleCourses = [];
    querySnapshot.forEach(doc => {
        accessibleCourses.push({
            id: doc.id,
            ...doc.data()
        });
    });

    return accessibleCourses;
}

// دالة الإضافة (Create) - المستخدمة في AddCourseModal.jsx
export const AddCourse = async (courseInfo) => {
    // التأكد من أن المالك مُضاف كعضو في المقرر
    if (!(courseInfo.users.includes(courseInfo.owner))) {
        courseInfo.users.push(courseInfo.owner);
    }
    try {
        await addDoc(collection(db, "courses"), {
            name: courseInfo.name,
            desc: courseInfo.desc,
            users: courseInfo.users,
            owner: courseInfo.owner,
            createdAt: new Date()
        });
        return true;
    }
    catch (error) {
        console.log("Error adding course:", error);
        return false;
    }
}

// دالة التحديث (Update)
export const UpdateCourse = async (courseInfo) => {
    const courseDocRef = doc(db, "courses", courseInfo.id);

    if (!(courseInfo.users.includes(courseInfo.owner))) {
        courseInfo.users.push(courseInfo.owner);
    }

    try {
        await setDoc(courseDocRef, {
            name: courseInfo.name,
            desc: courseInfo.desc,
            users: courseInfo.users,
            owner: courseInfo.owner,
        }, { merge: true });
        return true;
    }
    catch (error) {
        console.log("Error updating course:", error);
        return false;
    }
}

// دالة الحذف (Delete)
export const DeleteCourse = async (courseId) => {
    const courseDocRef = doc(db, "courses", courseId);
    try {
        await deleteDoc(courseDocRef);
        return true;
    }
    catch (error) {
        console.log("Error deleting course:", error);
        return false;
    }
}


// ===================================
// دوال المهام (Tasks CRUD) - تستخدم لاحقاً في جزء الطالب 3
// ===================================

export const getCourseTasks = async (courseId) => {
    const tasksColRef = collection(db, "courses", courseId, "tasks");
    const querySnapshot = await getDocs(tasksColRef);
    
    let tasks = [];
    querySnapshot.forEach(doc => {
        tasks.push({
            id: doc.id,
            ...doc.data()
        });
    });
    return tasks;
}

export const AddTask = async (courseId, taskInfo) => {
    const tasksColRef = collection(db, "courses", courseId, "tasks");
    try {
        await addDoc(tasksColRef, {
            ...taskInfo
        });
        return true;
    }
    catch (error) {
        console.log("Error adding task:", error);
        return false;
    }
}

export const UpdateTask = async (courseId, taskId, taskInfo) => {
    const docRef = doc(db, "courses", courseId, "tasks", taskId);
    try {
        await setDoc(docRef, {
            ...taskInfo
        }, { merge: true });
        return true;
    }
    catch (error) {
        console.log("Error updating task:", error);
        return false;
    }
}

export const DeleteTask = async (courseId, taskId) => {
    const docRef = doc(db, "courses", courseId, "tasks", taskId);
    try {
        await deleteDoc(docRef);
        return true;
    }
    catch (error) {
        console.log("Error deleting task:", error);
        return false;
    }
}