import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { auth, db } from '../firebase';
import { collection, doc, onSnapshot, query, orderBy } from 'firebase/firestore'; 

import TaskItem from '../components/TaskItem';
import TaskFormModal from '../components/TaskFormModal';

function CourseView() {
    
    const { courseId } = useParams();
    
    const [courseInfo, setCourseInfo] = useState(null);
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingTask, setEditingTask] = useState(null); 

    // فلترة حسب الحالة
    const [filterStatus, setFilterStatus] = useState('all'); // 'all', 'Complete', 'Incomplete', 'Pending'
    // السورت بدون priority
    const [sortBy, setSortBy] = useState('dueDate'); // 'dueDate', 'createdAt'
   
    const navigate = useNavigate();

    // 1. جلب بيانات المقرر والمهام بشكل لحظي
    useEffect(() => {
        const user = auth.currentUser;
        if (!user) {
            navigate('/login');
            return;
        }
        
        // 1.1 جلب معلومات المقرر
        const courseDocRef = doc(db, "courses", courseId);
        const unsubscribeCourse = onSnapshot(courseDocRef, (docSnap) => {
            if (docSnap.exists()) {
                setCourseInfo(docSnap.data());
            } else {
                alert("Course not found!");
                navigate('/dashboard');
            }
        });

        // 1.2 جلب المهام بالتزامن اللحظي
        const tasksColRef = collection(db, "courses", courseId, "tasks");
        const tasksQuery = query(tasksColRef, orderBy("createdAt", "desc"));

        const unsubscribeTasks = onSnapshot(tasksQuery, (snapshot) => {
            const tasksList = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }));
            setTasks(tasksList);
            setLoading(false);
        }, (error) => {
            console.error("Error fetching tasks: ", error);
            setLoading(false);
        });

        return () => {
            unsubscribeCourse();
            unsubscribeTasks();
        };
    }, [courseId, navigate]);

    // فلترة وفرز المهام
    const filteredAndSortedTasks = tasks
        .filter(task => {
            const currentStatus = task.status || 'Pending';
            if (filterStatus === 'all') return true;
            return currentStatus === filterStatus; 
        })
        .sort((a, b) => {
            if (sortBy === 'dueDate') {
                const dateA = a.dueDate?.seconds || Infinity;
                const dateB = b.dueDate?.seconds || Infinity;
                return dateA - dateB; 
            }
            if (sortBy === 'createdAt') {
                const dateA = a.createdAt?.seconds || 0;
                const dateB = b.createdAt?.seconds || 0;
                return dateB - dateA; 
            }
            return 0; 
        });

    const handleOpenModal = (task = null) => {
        setEditingTask(task);
        setIsModalOpen(true);
    };

    if (loading) {
        return <p style={{textAlign: 'center', marginTop: '50px'}}>Loading course tasks...</p>;
    }
    
    return (
        // 🔹 هذا الـ div يغطي كامل الصفحة وعليه الخلفية
        <div style={styles.page}>
            {/* هذا الصندوق هو محتوى الصفحة فوق الخلفية */}
            <div style={styles.container}>
                <button onClick={() => navigate('/dashboard')} style={styles.backButton}>
                    &larr; Back to Dashboard
                </button>
                
                <h1 style={styles.courseTitle}>{courseInfo?.name || 'Loading...'}</h1>
                <p style={styles.courseDesc}>{courseInfo?.desc}</p>
                <hr />

                <div style={styles.taskHeader}>
                    <h2>Tasks List ({filteredAndSortedTasks.length})</h2>
                    <button onClick={() => handleOpenModal()} style={styles.addTaskButton}>
                        + Add New Task
                    </button>
                </div>

                <div style={styles.controlsContainer}>
                    {/* فلترة بالحالة */}
                    <select 
                        value={filterStatus} 
                        onChange={(e) => setFilterStatus(e.target.value)}
                        style={styles.selectControl}
                    >
                        <option value="all">Filter: All Tasks</option>
                        <option value="Pending">Filter: Pending</option>
                        <option value="Incomplete">Filter: Incomplete (To Do)</option>
                        <option value="Complete">Filter: Completed</option>
                    </select>

                    {/* السورت بدون priority */}
                    <select 
                        value={sortBy} 
                        onChange={(e) => setSortBy(e.target.value)}
                        style={styles.selectControl}
                    >
                        <option value="dueDate">Sort by: Due Date (Soonest)</option>
                        <option value="createdAt">Sort by: Creation Date (Newest)</option>
                    </select>
                </div>
                
                <div style={styles.tasksList}>
                    {filteredAndSortedTasks.length > 0 ? (
                        filteredAndSortedTasks.map(task => (
                            <TaskItem 
                                key={task.id} 
                                courseId={courseId} 
                                task={task} 
                                onEdit={() => handleOpenModal(task)}
                            />
                        ))
                    ) : (
                        <p style={styles.noTasks}>No tasks match the current filter/sort criteria.</p>
                    )}
                </div>

                <TaskFormModal 
                    isOpen={isModalOpen}
                    onClose={() => {
                        setIsModalOpen(false);
                        setEditingTask(null); 
                    }}
                    courseId={courseId}
                    taskToEdit={editingTask}
                />
            </div>
        </div>
    );
}

// 🎨 التنسيقات
const styles = {
    // 🔹 خلفية الصفحة كاملة
    page: {
        minHeight: '100vh',
        margin: 0,
        padding: '20px 10px',
        backgroundImage: "url('/pic.jpg')", // ← هنا صورتك
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'flex-start',
    },

    // 🔹 الصندوق اللي فيه المحتوى
    container: { 
        padding: '10px', 
        maxWidth: '900px', 
        width: '100%',
        margin: '0 auto', 
        borderRadius: '8px', 
        boxShadow: '0 2px 10px rgba(0,0,0,0.15)',
        backgroundColor: 'rgba(190, 197, 220, 0.44)', // خلفية شفافة غامقة فوق الصورة عشان يبان النص الأبيض
    },

    backButton: { 
        marginBottom: '20px', 
        padding: '10px 28px', 
        backgroundColor: '#0c1f36ff', 
        color: 'white', 
        border: 'none', 
        borderRadius: '5px', 
        cursor: 'pointer',
        fontWeight: '600'
    },

    courseTitle: { 
        color: '#0a244be0', 
        textAlign: 'center', 
        fontSize: '1.8rem', 
        fontWeight: 'bold',
        margin: '0 0 10px 0'
    },

    courseDesc: { 
        color: '#000000ff', 
        textAlign: 'center', 
        fontStyle: 'italic', 
        marginBottom: '20px',
        fontSize: '1rem'
    },

    taskHeader: { 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        margin: '20px 0', 
        flexWrap: 'wrap' 
    }, 

    addTaskButton: { 
        padding: '10px 20px', 
        backgroundColor: '#568fb1ff',  // سماوي فاتح
        color: 'white', 
        border: 'none', 
        borderRadius: '5px', 
        cursor: 'pointer', 
        margin: '5px 0',
        fontWeight: '600'
    }, 

    controlsContainer: {
        display: 'flex',
        gap: '15px',
        marginBottom: '20px',
        flexWrap: 'wrap',
    },

    selectControl: {
        padding: '10px 15px',
        borderRadius: '5px',
        border: '1px solid #ccc',
        fontSize: '1rem',
        cursor: 'pointer',
        minWidth: '200px',
    },

    tasksList: { 
        marginTop: '20px' 
    },

    noTasks: { 
        textAlign: 'center', 
        color: '#f0f0f0' 
    },
};

export default CourseView;
