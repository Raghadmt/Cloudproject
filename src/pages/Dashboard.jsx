import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { logout } from '../services/authService'; // نستخدم logout من Auth Service
import { auth, db } from '../firebase'; 
import { collection, query, where, onSnapshot } from 'firebase/firestore'; // استيراد onSnapshot

// استيراد المكونات التي تم إنشاؤها
import CourseCard from '../components/CourseCard';
import AddCourseModal from '../components/AddCourseModel'; 

function Dashboard() {
    const [courses, setCourses] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [loading, setLoading] = useState(true);

    const navigate = useNavigate();

    const handleLogout = async () => {
        await logout(); // تسجيل الخروج من Firebase
        navigate('/login'); // التوجيه لصفحة الدخول
    };

    
    
    // الجزء الحاسم: استخدام useEffect و onSnapshot للمزامنة اللحظية
    useEffect(() => {
        const user = auth.currentUser;
        
        if (!user) {
            // حماية المسار: إذا لم يكن المستخدم موجوداً، عُد لصفحة الدخول
            navigate('/login');
            return;
        }

        // إنشاء استعلام (Query) لجلب المقررات التي تضم بريد المستخدم الحالي
        const coursesQuery = query(
            collection(db, "courses"),
            where("users", "array-contains", user.email)
        );

        // onSnapshot ينشئ مستمعاً يراقب قاعدة البيانات ويحدث البيانات تلقائياً
        const unsubscribe = onSnapshot(coursesQuery, (snapshot) => {
            const coursesList = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }));
            
            setCourses(coursesList);
            setLoading(false);
        }, (error) => {
            console.error("Error fetching real-time courses: ", error);
            setLoading(false);
        });

        // دالة التنظيف (Cleanup function): تتوقف عن الاستماع عند إغلاق الصفحة
        return () => unsubscribe(); 
        
    }, [navigate]); // navigate كـ dependency لتجنب التحذيرات

    // -------------------------------------------------------------
    // يتم تمرير دالة فارغة لـ onCourseAdded لأن onSnapshot 
    // هو من يقوم بالتحديث تلقائياً، فلا حاجة لجلب البيانات يدوياً!
    // -------------------------------------------------------------

    return (
        <div style={styles.dashboardContainer}>
            <header style={styles.header}>
                <h2 style={{color: 'white'}}>Welcome, {auth.currentUser?.email}</h2>
                <div>
                    <button onClick={() => setIsModalOpen(true)} style={styles.addButton}>
                        + Add New Course
                    </button>
                    
                    <button onClick={handleLogout} style={styles.logoutButton}>
                        Logout
                    </button>
                </div>
            </header>

            {loading && <p style={{textAlign: 'center'}}>Loading courses in real-time...</p>}

            <div style={styles.coursesGrid}>
                {courses.length > 0 ? (
                    courses.map(course => (
                        <CourseCard key={course.id} course={course} />
                    ))
                ) : (
                    !loading && <p style={{textAlign: 'center', fontSize: '1.2rem'}}>You are not a member of any course. Start by adding one!</p>
                )}
            </div>

            <AddCourseModal 
                isOpen={isModalOpen} 
                onClose={() => setIsModalOpen(false)} 
                
                onCourseAdded={() => {}} 
            />
        </div>
    );
}
const styles = {
    dashboardContainer: { 
        padding: '20px', 
       
        margin: '0 auto',
        backgroundImage: 'url("/pic.jpg")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        minHeight: '100vh',
        boxSizing: 'border-box'
    },
    header: { 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        marginBottom: '30px', 
        borderBottom: '1px solid #ccc', 
        paddingBottom: '10px',
        flexWrap: 'wrap'
    },
    welcomeText: { 
        color: '#0A2342',
        fontSize: '24px',
        marginBottom: '10px'
    },
    headerButtons: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: '20px'
    },
    addButton: { 
        padding: '10px 15px', 
        backgroundColor: '#0A2342', 
        color: 'white', 
        border: 'none', 
        borderRadius: '5px', 
        cursor: 'pointer',
        flex: '1 1 auto',
        minWidth: '120px'
    },
    logoutButton: { 
        padding: '10px 15px', 
        backgroundColor: '#6293ceff', 
        color: 'white', 
        border: 'none',borderRadius: '5px', 
        cursor: 'pointer',
        flex: '1 1 auto',
        minWidth: '120px'
    },
    coursesGrid: { 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', 
        gap: '20px'
    }
};

export default Dashboard;