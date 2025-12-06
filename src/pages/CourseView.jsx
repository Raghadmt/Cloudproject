/*import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { auth, db } from '../firebase';
import { collection, doc, onSnapshot, query, orderBy } from 'firebase/firestore'; 

import TaskItem from '../components/TaskItem';
import TaskFormModal from '../components/TaskFormModal';

function CourseView() {
    
    // جلب مُعرّف المقرر من الرابط (المسار الديناميكي)
    const { courseId } = useParams();
    
    const [courseInfo, setCourseInfo] = useState(null);
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingTask, setEditingTask] = useState(null); // المهمة التي يتم تعديلها (null للإضافة)


   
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

        // 1.2 جلب المهام (الـ Subcollection) بالتزامن اللحظي
        const tasksColRef = collection(db, "courses", courseId, "tasks");
        // يمكن إضافة ترتيب للمهام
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

        // دالة التنظيف: إيقاف المستمعين عند مغادرة الصفحة
        return () => {
            unsubscribeCourse();
            unsubscribeTasks();
        };
    }, [courseId, navigate]);


    // 2. دالة لفتح النموذج للإضافة أو التعديل
    const handleOpenModal = (task = null) => {
        setEditingTask(task); // تمرير المهمة للتعديل، أو null للإضافة
        setIsModalOpen(true);
    };

    if (loading) {
        return <p style={{textAlign: 'center', marginTop: '50px'}}>Loading course tasks...</p>;
    }
    
    return (
        <div style={styles.container}>
            <button onClick={() => navigate('/dashboard')} style={styles.backButton}>
                &larr; Back to Dashboard
            </button>
            
            <h1 style={styles.courseTitle}>{courseInfo?.name || 'Loading...'}</h1>
            <p style={styles.courseDesc}>{courseInfo?.desc}</p>
            <hr />

            <div style={styles.taskHeader}>
                <h2>Tasks List ({tasks.length})</h2>
                <button onClick={() => handleOpenModal()} style={styles.addTaskButton}>
                    + Add New Task
                </button>
            </div>
            
            <div style={styles.tasksList}>
                {tasks.length > 0 ? (
                    tasks.map(task => (
                        <TaskItem 
                            key={task.id} 
                            courseId={courseId} 
                            task={task} 
                            onEdit={() => handleOpenModal(task)}
                        />
                    ))
                ) : (
                    <p style={styles.noTasks}>No tasks have been added yet!</p>
                )}
            </div>

           
            <TaskFormModal 
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                courseId={courseId}
                taskToEdit={editingTask}
            />
        </div>
    );
}

const styles = {
    container: { padding: '20px', maxWidth: '900px', margin: '0 auto', backgroundColor: '#f9f9f9', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' },
    backButton: { marginBottom: '20px', padding: '8px 15px', backgroundColor: '#6c757d', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' },
    courseTitle: { color: '#007bff', borderBottom: '2px solid #007bff', paddingBottom: '10px' },
    courseDesc: { color: '#555', fontStyle: 'italic', marginBottom: '20px' },
    taskHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '20px 0' },
    addTaskButton: { padding: '10px 15px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' },
    tasksList: { marginTop: '20px' },
    noTasks: { textAlign: 'center', color: '#888' }
};

export default CourseView;
*/
/*import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { auth, db } from '../firebase';
import { collection, doc, onSnapshot, query, orderBy } from 'firebase/firestore'; 

import TaskItem from '../components/TaskItem';
import TaskFormModal from '../components/TaskFormModal';

function CourseView() {
    
    // جلب مُعرّف المقرر من الرابط (المسار الديناميكي)
    const { courseId } = useParams();
    
    const [courseInfo, setCourseInfo] = useState(null);
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingTask, setEditingTask] = useState(null); // المهمة التي يتم تعديلها (null للإضافة)

    // 🛠️ التعديل 1: إضافة حالتي الفرز والفلترة 🛠️
    const [filterStatus, setFilterStatus] = useState('all'); // 'all', 'completed', 'incomplete'
    const [sortBy, setSortBy] = useState('dueDate'); // 'dueDate', 'createdAt'

   
    const navigate = useNavigate();

    // 1. جلب بيانات المقرر والمهام بشكل لحظي
    useEffect(() => {
// ... (كود useEffect لم يتغير) ...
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

        // 1.2 جلب المهام (الـ Subcollection) بالتزامن اللحظي
        const tasksColRef = collection(db, "courses", courseId, "tasks");
        // يمكن إضافة ترتيب للمهام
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

        // دالة التنظيف: إيقاف المستمعين عند مغادرة الصفحة
        return () => {
            unsubscribeCourse();
            unsubscribeTasks();
        };
    }, [courseId, navigate]);


    // 🛠️ التعديل 2: منطق الفلترة والفرز 🛠️
    const filteredAndSortedTasks = tasks
        // 1. الفلترة
        .filter(task => {
            if (filterStatus === 'completed') {
                return task.completed;
            }
            if (filterStatus === 'incomplete') {
                return !task.completed; 
            }
            return true; // عرض الكل
        })
        // 2. الفرز
        .sort((a, b) => {
            if (sortBy === 'dueDate') {
                // الفرز حسب تاريخ الاستحقاق (الأقدم أولاً)
                const dateA = a.dueDate?.seconds || Infinity;
                const dateB = b.dueDate?.seconds || Infinity;
                return dateA - dateB; 
            }
            if (sortBy === 'createdAt') {
                // الفرز حسب تاريخ الإنشاء (الأحدث أولاً)
                const dateA = a.createdAt?.seconds || 0;
                const dateB = b.createdAt?.seconds || 0;
                return dateB - dateA; 
            }
            return 0; 
        });

    // 2. دالة لفتح النموذج للإضافة أو التعديل
    const handleOpenModal = (task = null) => {
        setEditingTask(task); // تمرير المهمة للتعديل، أو null للإضافة
        setIsModalOpen(true);
    };

    if (loading) {
        return <p style={{textAlign: 'center', marginTop: '50px'}}>Loading course tasks...</p>;
    }
    
    return (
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
                <select 
                    value={filterStatus} 
                    onChange={(e) => setFilterStatus(e.target.value)}
                    style={styles.selectControl}
                >
                    <option value="all">Filter: All Tasks</option>
                    <option value="incomplete">Filter: To Do</option>
                    <option value="completed">Filter: Completed</option>
                </select>

                <select 
                    value={sortBy} 
                    onChange={(e) => setSortBy(e.target.value)}
                    style={styles.selectControl}
                >
                    <option value="dueDate">Sort by: Due Date (Asc)</option>
                    <option value="createdAt">Sort by: Creation Date (Desc)</option>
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
                    setEditingTask(null); // لضمان تصفير المهمة المعدلة عند الإغلاق
                }}
                courseId={courseId}
                taskToEdit={editingTask}
            />
        </div>
    );
}

const styles = {
    container: { padding: '20px', maxWidth: '900px', margin: '0 auto', backgroundColor: '#f9f9f9', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' },
    backButton: { marginBottom: '20px', padding: '8px 15px', backgroundColor: '#6c757d', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' },
    courseTitle: { color: '#007bff', borderBottom: '2px solid #007bff', paddingBottom: '10px' },
    courseDesc: { color: '#555', fontStyle: 'italic', marginBottom: '20px' },
    taskHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '20px 0' },
    addTaskButton: { padding: '10px 15px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' },
    tasksList: { marginTop: '20px' },
    noTasks: { textAlign: 'center', color: '#888' },
    
    // 🛠️ التعديل 5: إضافة تنسيقات جديدة لأدوات التحكم (Styles) 🛠️
    controlsContainer: {
        display: 'flex',
        gap: '15px',
        marginBottom: '20px',
        flexWrap: 'wrap', // لضمان التجاوب (Responsive)
    },
    selectControl: {
        padding: '10px 15px',
        borderRadius: '5px',
        border: '1px solid #ccc',
        fontSize: '1rem',
        cursor: 'pointer',
    },
};

export default CourseView;*/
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

    // 🛠️ التعديل 1: تحديث خيارات الحالة (status) 🛠️
    const [filterStatus, setFilterStatus] = useState('all'); // 'all', 'Complete', 'Incomplete', 'Pending'
    // 🛠️ التعديل 1: إضافة خيار الفرز حسب الأولوية 🛠️
    const [sortBy, setSortBy] = useState('priority'); // 'priority', 'dueDate', 'createdAt'

   
    const navigate = useNavigate();

    // 1. جلب بيانات المقرر والمهام بشكل لحظي
    useEffect(() => {
// ... (كود useEffect لم يتغير) ...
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

        // 1.2 جلب المهام (الـ Subcollection) بالتزامن اللحظي
        const tasksColRef = collection(db, "courses", courseId, "tasks");
        // ملاحظة: ترتيب Firestore الأولي حسب تاريخ الإنشاء لضمان الاستقرار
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

        // دالة التنظيف: إيقاف المستمعين عند مغادرة الصفحة
        return () => {
            unsubscribeCourse();
            unsubscribeTasks();
        };
    }, [courseId, navigate]);

    // دالة مساعدة لتعيين قيمة رقمية للأولوية
    const getPriorityValue = (priority) => {
        switch (priority) {
            case 'High': return 3;
            case 'Medium': return 2;
            case 'Low': return 1;
            default: return 0;
        }
    };


    // 🛠️ التعديل 2: منطق الفلترة والفرز المحدث 🛠️
    const filteredAndSortedTasks = tasks
        // 1. الفلترة (اعتمادًا على حقل status الجديد)
        .filter(task => {
            const currentStatus = task.status || 'Pending'; // نستخدم 'Pending' كقيمة افتراضية
            if (filterStatus === 'all') {
                return true;
            }
            // 🛠️ الفلترة حسب الحالة 🛠️
            return currentStatus === filterStatus; 
        })
        // 2. الفرز
        .sort((a, b) => {
            
            // 🛠️ الفرز الأساسي: حسب الأولوية (الأعلى أولاً) 🛠️
            if (sortBy === 'priority') {
                const priorityA = getPriorityValue(a.priority);
                const priorityB = getPriorityValue(b.priority);
                if (priorityB !== priorityA) {
                    return priorityB - priorityA; // الأولوية الأعلى أولاً
                }
                // عند تساوي الأولوية، يتم الفرز حسب تاريخ الاستحقاق
                const dateA = a.dueDate?.seconds || Infinity;
                const dateB = b.dueDate?.seconds || Infinity;
                return dateA - dateB; // الأقدم أولاً
            }


            if (sortBy === 'dueDate') {
                // الفرز حسب تاريخ الاستحقاق (الأقدم أولاً)
                const dateA = a.dueDate?.seconds || Infinity;
                const dateB = b.dueDate?.seconds || Infinity;
                return dateA - dateB; 
            }
            if (sortBy === 'createdAt') {
                // الفرز حسب تاريخ الإنشاء (الأحدث أولاً)
                const dateA = a.createdAt?.seconds || 0;
                const dateB = b.createdAt?.seconds || 0;
                return dateB - dateA; 
            }
            return 0; 
        });

    // 2. دالة لفتح النموذج للإضافة أو التعديل
    const handleOpenModal = (task = null) => {
        setEditingTask(task); // تمرير المهمة للتعديل، أو null للإضافة
        setIsModalOpen(true);
    };

    if (loading) {
        return <p style={{textAlign: 'center', marginTop: '50px'}}>Loading course tasks...</p>;
    }
    
    return (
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

            {/* 🛠️ التعديل 3: أدوات التحكم المحدثة 🛠️ */}
            <div style={styles.controlsContainer}>
                {/* قائمة الفلترة حسب الحالة */}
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

                {/* قائمة الفرز */}
                <select 
                    value={sortBy} 
                    onChange={(e) => setSortBy(e.target.value)}
                    style={styles.selectControl}
                >
                    <option value="priority">Sort by: Priority (High to Low)</option>
                    <option value="dueDate">Sort by: Due Date (Soonest)</option>
                    <option value="createdAt">Sort by: Creation Date (Newest)</option>
                </select>
            </div>
            {/* نهاية أدوات التحكم */}
            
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

            {/* تضمين نموذج الإضافة/التعديل */}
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
    );
}
/*
const styles = {
    // 🛠️ التعديل 4: تحسين التجاوب 🛠️
    container: { padding: '10px', maxWidth: '900px', margin: '0 auto', backgroundColor: '#f9f9f9', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' },
    backButton: { marginBottom: '20px', padding: '8px 15px', backgroundColor: '#6c757d', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' },
    courseTitle: { color: '#007bff', borderBottom: '2px solid #007bff', paddingBottom: '10px' },
    courseDesc: { color: '#555', fontStyle: 'italic', marginBottom: '20px' },
    taskHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '20px 0', flexWrap: 'wrap' }, // إضافة flexWrap
    addTaskButton: { padding: '10px 15px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', margin: '5px 0' }, // إضافة هامش لتجنب التداخل
    tasksList: { marginTop: '20px' },
    noTasks: { textAlign: 'center', color: '#888' },
    
    // حاوية التحكم متجاوبة بالفعل بفضل flexWrap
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
        minWidth: '200px', // ضمان عرض كافٍ في شاشات الجوال
    },
};*/
// ... (داخل CourseView.jsx)

const styles = {
    // 1. تصغير الهوامش في الشاشات الصغيرة
    container: { padding: '10px', maxWidth: '900px', margin: '0 auto', backgroundColor: '#f9f9f9', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' },
    
    // 2. رأس قائمة المهام: لضمان التفاف العنوان والزر في سطرين عند ضيق الشاشة
    taskHeader: { 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        margin: '20px 0', 
        flexWrap: 'wrap' // 👈 مفتاح التجاوب هنا
    }, 
    addTaskButton: { 
        padding: '10px 15px', 
        backgroundColor: '#28a745', 
        color: 'white', 
        border: 'none', 
        borderRadius: '5px', 
        cursor: 'pointer', 
        margin: '5px 0' // لتجنب التداخل
    }, 
    
    // 3. حاوية التحكم (الفرز والفلترة): لضمان التفاف العناصر
    controlsContainer: {
        display: 'flex',
        gap: '15px',
        marginBottom: '20px',
        flexWrap: 'wrap', // 👈 مفتاح التجاوب هنا
    },
    selectControl: {
        padding: '10px 15px',
        borderRadius: '5px',
        border: '1px solid #ccc',
        fontSize: '1rem',
        cursor: 'pointer',
        minWidth: '200px', // يضمن العرض المناسب
    },
    // ... بقية التنسيقات
};


export default CourseView;