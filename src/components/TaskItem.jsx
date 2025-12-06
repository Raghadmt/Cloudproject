/*import React from 'react';
import { DeleteTask, UpdateTask } from '../services/dataService'; // استخدام دوال الحذف والتعديل

function TaskItem({ courseId, task, onEdit }) {
    const handleDelete = async () => {
        if (window.confirm(`Are you sure you want to delete the task: "${task.title}"?`)) {
            await DeleteTask(courseId, task.id);
            // لا حاجة لإعادة تحميل القائمة، onSnapshot يتولى الأمر
        }
    };

    const handleToggleComplete = async () => {
        // تعديل حالة الإكمال للمهمة
        const updatedTask = { ...task, completed: !task.completed, completedAt: !task.completed ? new Date() : null };
        await UpdateTask(courseId, task.id, updatedTask);
        // لا حاجة لإعادة تحميل القائمة، onSnapshot يتولى الأمر
    };

    return (
        <div style={{ ...styles.item, backgroundColor: task.completed ? '#e9f7ef' : 'white' }}>
            <div style={styles.details}>
                <h4 style={styles.title}>{task.title}</h4>
                <p style={styles.description}>{task.description}</p>
                <p style={styles.meta}>
                    <span style={styles.dueDate}>Due: {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : 'N/A'}</span>
                    <span style={styles.assignedTo}>Assigned to: {task.assignedTo || 'Unassigned'}</span>
                </p>
            </div>

            <div style={styles.actions}>
                <button onClick={handleToggleComplete} style={{ ...styles.actionButton, backgroundColor: task.completed ? '#dc3545' : '#17a2b8' }}>
                    {task.completed ? 'Undo' : 'Complete'}
                </button>
                <button onClick={onEdit} style={{ ...styles.actionButton, backgroundColor: '#ffc107' }}>
                    Edit
                </button>
                <button onClick={handleDelete} style={{ ...styles.actionButton, backgroundColor: '#dc3545' }}>
                    Delete
                </button>
            </div>
        </div>
    );
}

const styles = {
    item: { 
        border: '1px solid #ddd', 
        borderRadius: '5px', 
        padding: '15px', 
        marginBottom: '10px', 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        transition: 'background-color 0.3s'
    },
    details: { flexGrow: 1 },
    title: { margin: '0 0 5px 0', color: '#333' },
    description: { fontSize: '0.9rem', color: '#666', marginBottom: '8px' },
    meta: { fontSize: '0.8rem', color: '#999' },
    dueDate: { marginRight: '15px' },
    assignedTo: { fontStyle: 'italic' },
    actions: { display: 'flex', gap: '8px' },
    actionButton: { padding: '8px 12px', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '0.8rem' }
};

export default TaskItem;
*/import React from 'react';
import { DeleteTask, UpdateTask } from '../services/dataService'; 

function TaskItem({ courseId, task, onEdit }) {
    const handleDelete = async () => {
        if (window.confirm(`Are you sure you want to delete the task: "${task.title}"?`)) {
            await DeleteTask(courseId, task.id);
        }
    };

    // دالة تحديث الحالة
    const handleUpdateStatus = async (newStatus) => {
        const updatedTask = { 
            ...task, 
            status: newStatus,
            // (اختياري) إضافة حقل وقت الإكمال إذا كانت الحالة 'Complete'
            completedAt: (newStatus === 'Complete') ? new Date() : null 
        };
        await UpdateTask(courseId, task.id, updatedTask);
    };


    // دالة لتحديد لون الأولوية
    const getPriorityColor = (priority) => {
        switch (priority) {
            case 'High': return '#dc3545'; 
            case 'Medium': return '#ffc107'; 
            case 'Low': return '#17a2b8'; 
            default: return '#6c757d'; 
        }
    };

    // 🛠️ التعديل 1: دالة لتحديد لون الخلفية والحالة 🛠️
    const getStatusStyle = (status) => {
        const currentStatus = status || 'Pending'; 
        
        switch (currentStatus) {
            case 'Complete': 
                return { 
                    backgroundColor: '#e9f7ef', // أخضر فاتح
                    borderColor: '#28a745',
                    statusText: 'Complete',
                };
            case 'Incomplete': 
                return { 
                    backgroundColor: '#fff0f0', // أحمر فاتح
                    borderColor: '#dc3545',
                    statusText: 'Incomplete',
                };
            case 'Pending': 
            default:
                return { 
                    backgroundColor: '#fffbe6', // أصفر/برتقالي فاتح
                    borderColor: '#ffc107',
                    statusText: 'Pending',
                };
        }
    };

    const statusInfo = getStatusStyle(task.status);
    
    return (
        <div style={{ 
            ...styles.item, 
            backgroundColor: statusInfo.backgroundColor,
            borderColor: statusInfo.borderColor,
        }}>
            <div style={styles.details}>
                <h4 style={styles.title}>{task.title}</h4>
                <p style={styles.description}>{task.description}</p>
                <p style={styles.meta}>
                    <span style={styles.priorityBadgeWrapper}>
                        {/* عرض الأولوية */}
                        <span style={{ 
                            ...styles.priorityBadge, 
                            backgroundColor: getPriorityColor(task.priority),
                        }}>
                            {task.priority || 'N/A'}
                        </span>
                        {/* عرض الحالة الجديدة */}
                        <span style={{ 
                            ...styles.priorityBadge, 
                            backgroundColor: statusInfo.borderColor, 
                            marginLeft: '10px'
                        }}>
                           Status: {statusInfo.statusText}
                        </span>
                    </span>
                    <span style={styles.dueDate}>Due: {task.dueDate ? new Date(task.dueDate.seconds * 1000).toLocaleDateString() : 'N/A'}</span>
                    <span style={styles.assignedTo}>Assigned to: {task.assignedTo || 'Unassigned'}</span>
                </p>
            </div>

            {/* 🛠️ التعديل 2: الأزرار الأربعة المطلوبة وغير المشروطة 🛠️ */}
            <div style={styles.actions}>
                
                {/* 1. زر الحذف */}
                <button onClick={handleDelete} style={{ ...styles.actionButton, backgroundColor: '#dc3545' }}>
                    Delete
                </button>

                {/* 2. زر التعديل */}
                <button onClick={onEdit} style={{ ...styles.actionButton, backgroundColor: '#ffc107' }}>
                    Edit
                </button>
                
                {/* 3. زر Mark Complete */}
                <button 
                    onClick={() => handleUpdateStatus('Complete')} 
                    style={{ 
                        ...styles.actionButton, 
                        backgroundColor: '#28a745' // أخضر
                    }}
                >
                    Mark Complete
                </button>
                
                {/* 4. زر Mark Incomplete */}
                <button 
                    onClick={() => handleUpdateStatus('Incomplete')} 
                    style={{ 
                        ...styles.actionButton, 
                        backgroundColor: '#007bff' // أزرق، لتجنب تداخل اللون مع Delete
                    }}
                >
                    Mark Incomplete
                </button>
                
            </div>
        </div>
    );
}
/*
const styles = {
    item: { 
        border: '1px solid', 
        borderRadius: '5px', 
        padding: '15px', 
        marginBottom: '10px', 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'flex-start',
        flexDirection: 'row',
        flexWrap: 'wrap', 
        transition: 'background-color 0.3s'
    },
    details: { 
        flexGrow: 1, 
        marginBottom: '10px',
        minWidth: '60%' 
    },
    title: { margin: '0 0 5px 0', color: '#333' },
    description: { fontSize: '0.9rem', color: '#666', marginBottom: '8px' },
    meta: { fontSize: '0.8rem', color: '#999', display: 'flex', flexDirection: 'column' },
    priorityBadgeWrapper: { marginBottom: '5px', display: 'flex', flexWrap: 'wrap' },
    priorityBadge: {
        color: 'white',
        padding: '2px 8px',
        borderRadius: '12px',
        fontWeight: 'bold',
        fontSize: '0.75rem',
        textTransform: 'uppercase',
    },
    dueDate: { marginRight: '15px', marginTop: '5px' },
    assignedTo: { fontStyle: 'italic', marginTop: '5px' },
    actions: { 
        display: 'flex', 
        gap: '8px',
        flexWrap: 'wrap', 
        justifyContent: 'flex-end',
        alignSelf: 'flex-start', 
        minWidth: '200px' 
    },
    actionButton: { padding: '8px 12px', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '0.8rem' }
};
*/
// ... (داخل TaskItem.jsx)

const styles = {
    item: { 
        border: '1px solid', 
        borderRadius: '5px', 
        padding: '15px', 
        marginBottom: '10px', 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'flex-start',
        // 👈 هذا هو التجاوب: يبدأ كـ 'row' ثم يصبح 'column' عند ضيق المساحة
        flexDirection: 'row', 
        flexWrap: 'wrap', 
        transition: 'background-color 0.3s',
        
        // يمكننا إضافة Media Query بسيطة هنا لتغيير الاتجاه بشكل إجباري
        // على سبيل المثال، لجعلها عمودية في الشاشات الصغيرة جداً:
        '@media (max-width: 600px)': {
            flexDirection: 'column',
        },
    },
    details: { 
        flexGrow: 1, 
        marginBottom: '10px',
        minWidth: '60%' // التفاصيل تأخذ الأغلبية
    },
    
    actions: { 
        display: 'flex', 
        gap: '8px',
        flexWrap: 'wrap', // 👈 التفاف الأزرار
        justifyContent: 'flex-end',
        alignSelf: 'flex-start', 
        minWidth: '200px',
        
        // عند الشاشات الصغيرة، اجعل الأزرار ممتدة على عرض الحاوية (مظهر عمودي)
        '@media (max-width: 600px)': {
            justifyContent: 'flex-start',
            flexDirection: 'column',
            alignSelf: 'stretch', // لجعل الحاوية تمتد
            minWidth: '100%',
        },
    },
    actionButton: { 
        padding: '8px 12px', 
        color: 'white', 
        border: 'none', 
        borderRadius: '4px', 
        cursor: 'pointer', 
        fontSize: '0.8rem',
        
        // عند الشاشات الصغيرة، اجعل كل زر يأخذ العرض الكامل
        '@media (max-width: 600px)': {
            width: '100%',
            margin: '4px 0',
        },
    }
    // ... بقية التنسيقات
};


export default TaskItem;