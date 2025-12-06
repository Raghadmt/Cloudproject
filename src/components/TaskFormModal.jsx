/*import React, { useState, useEffect } from 'react';
import { AddTask, UpdateTask } from '../services/dataService';

function TaskFormModal({ isOpen, onClose, courseId, taskToEdit }) {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [assignedTo, setAssignedTo] = useState('');
    const [dueDate, setDueDate] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const isEditing = !!taskToEdit;
    
    // عند التعديل، قم بتحميل بيانات المهمة إلى الحقول
    useEffect(() => {
        if (taskToEdit) {
            setTitle(taskToEdit.title || '');
            setDescription(taskToEdit.description || '');
            setAssignedTo(taskToEdit.assignedTo || '');
            // تحويل التاريخ من Firestore Timestamp أو Date إلى صيغة input type="date"
            const date = taskToEdit.dueDate ? (new Date(taskToEdit.dueDate.seconds * 1000)).toISOString().split('T')[0] : '';
            setDueDate(date);
        } else {
            // للإضافة، قم بتصفير الحقول
            setTitle('');
            setDescription('');
            setAssignedTo('');
            setDueDate('');
        }
        setError('');
    }, [taskToEdit, isOpen]);

    if (!isOpen) return null;

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        // جمع بيانات المهمة
        const taskData = {
            title,
            description,
            assignedTo,
            dueDate: dueDate ? new Date(dueDate) : null,
            completed: isEditing ? taskToEdit.completed : false, // الحفاظ على الحالة أو البدء بـ false
            createdAt: isEditing ? taskToEdit.createdAt : new Date(), // الحفاظ على تاريخ الإنشاء
        };

        let success = false;
        
        if (isEditing) {
            // استخدام دالة التعديل
            success = await UpdateTask(courseId, taskToEdit.id, taskData);
        } else {
            // استخدام دالة الإضافة
            success = await AddTask(courseId, taskData);
        }
        
        setLoading(false);

        if (success) {
            onClose(); // إغلاق النموذج
          // setEditingTask(null);
        } else {
            setError('Operation failed. Check console for details.');
        }
    };

    return (
        <div style={styles.overlay}>
            <div style={styles.modal}>
                <h3 style={styles.title}>{isEditing ? 'Edit Task' : 'Add New Task'}</h3>
                
                {error && <p style={styles.errorText}>{error}</p>}
                
                <form onSubmit={handleSubmit} style={styles.form}>
                    <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Task Title" required style={styles.input}/>
                    <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Detailed Description" rows="3" required style={styles.input}/>
                    <input type="text" value={assignedTo} onChange={(e) => setAssignedTo(e.target.value)} placeholder="Assigned to (Email or Name)" style={styles.input}/>
                    <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} required style={styles.input}/>

                    <div style={styles.actions}>
                        <button type="button" onClick={onClose} style={styles.cancelButton}>Cancel</button>
                        <button type="submit" disabled={loading} style={styles.submitButton}>
                            {loading ? (isEditing ? 'Saving...' : 'Adding...') : (isEditing ? 'Save Changes' : 'Add Task')}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

const styles = {
    overlay: { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 },
    modal: { backgroundColor: 'white', padding: '30px', borderRadius: '10px', width: '90%', maxWidth: '500px', boxShadow: '0 5px 15px rgba(0,0,0,0.3)' },
    title: { borderBottom: '2px solid #28a745', paddingBottom: '10px', marginBottom: '20px', color: '#28a745' },
    form: { display: 'flex', flexDirection: 'column' },
    input: { padding: '10px', margin: '8px 0', borderRadius: '5px', border: '1px solid #ccc', resize: 'none' },
    actions: { display: 'flex', justifyContent: 'flex-end', marginTop: '20px' },
    cancelButton: { padding: '10px 15px', marginRight: '10px', border: '1px solid #ccc', borderRadius: '5px', cursor: 'pointer', backgroundColor: '#eee' },
    submitButton: { padding: '10px 15px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' },
    errorText: { color: 'red', marginBottom: '10px' }
};

export default TaskFormModal;
*/
import React, { useState, useEffect } from 'react';
import { AddTask, UpdateTask } from '../services/dataService';

function TaskFormModal({ isOpen, onClose, courseId, taskToEdit }) {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [assignedTo, setAssignedTo] = useState('');
    const [dueDate, setDueDate] = useState('');
    const [priority, setPriority] = useState('Medium'); // تمت الإضافة من قبل
    // 🛠️ التعديل 1: استبدال 'completed' بحالة 'status' 🛠️
    const [status, setStatus] = useState('Todo'); // القيم: 'Todo', 'Pending', 'Complete'

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const isEditing = !!taskToEdit;
    
    // عند التعديل، قم بتحميل بيانات المهمة إلى الحقول
    useEffect(() => {
        if (taskToEdit) {
            setTitle(taskToEdit.title || '');
            setDescription(taskToEdit.description || '');
            setAssignedTo(taskToEdit.assignedTo || '');
            setPriority(taskToEdit.priority || 'Medium'); 
            // 🛠️ التعديل 1: تحميل حالة الـ Status عند التعديل 🛠️
            // ملاحظة: إذا كانت البيانات القديمة تستخدم 'completed: true/false'، ستحتاج لتحويلها إلى 'Complete'/'Todo' في Data Service
            setStatus(taskToEdit.status || (taskToEdit.completed ? 'Complete' : 'Todo'));
            
            const date = taskToEdit.dueDate ? (new Date(taskToEdit.dueDate.seconds * 1000)).toISOString().split('T')[0] : '';
            setDueDate(date);
        } else {
            // للإضافة، قم بتصفير الحقول
            setTitle('');
            setDescription('');
            setAssignedTo('');
            setDueDate('');
            setPriority('Medium');
            // 🛠️ التعديل 1: حالة الإضافة الافتراضية هي 'Todo' 🛠️
            setStatus('Todo');
        }
        setError('');
    }, [taskToEdit, isOpen]);

    if (!isOpen) return null;

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        // جمع بيانات المهمة
        const taskData = {
            title,
            description,
            assignedTo,
            dueDate: dueDate ? new Date(dueDate) : null,
            priority,
            // 🛠️ التعديل 1: حفظ حالة الـ Status الجديدة 🛠️
            status,
            // ملاحظة: حذف حقل 'completed' القديم إذا كنت ستعتمد فقط على 'status'
            createdAt: isEditing ? taskToEdit.createdAt : new Date(), 
        };

        // ملاحظة: نستخدم هذا الحقل المؤقت فقط لتمرير بيانات الحالة
        // إذا كنا نستخدم 'status'، يجب إزالة حقل 'completed' من الكود
        // if (taskData.completed !== undefined) delete taskData.completed;


        let success = false;
        
        if (isEditing) {
            // نمرر البيانات الجديدة التي تحتوي على 'status'
            success = await UpdateTask(courseId, taskToEdit.id, taskData);
        } else {
            success = await AddTask(courseId, taskData);
        }
        
        setLoading(false);

        if (success) {
            onClose(); 
        } else {
            setError('Operation failed. Check console for details.');
        }
    };

    return (
        <div style={styles.overlay}>
            <div style={styles.modal}>
                <h3 style={styles.title}>{isEditing ? 'Edit Task' : 'Add New Task'}</h3>
                
                {error && <p style={styles.errorText}>{error}</p>}
                
                <form onSubmit={handleSubmit} style={styles.form}>
                    <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Task Title" required style={styles.input}/>
                    <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Detailed Description" rows="3" required style={styles.input}/>
                    <input type="text" value={assignedTo} onChange={(e) => setAssignedTo(e.target.value)} placeholder="Assigned to (Email or Name)" style={styles.input}/>

                    {/* حقل الأولوية */}
                    <select 
                        value={priority} 
                        onChange={(e) => setPriority(e.target.value)} 
                        required 
                        style={styles.input}
                    >
                        <option value="High">High Priority</option>
                        <option value="Medium">Medium Priority</option>
                        <option value="Low">Low Priority</option>
                    </select>
                    
                    {/* 🛠️ التعديل 2: إضافة حقل اختيار الحالة (Status Select) 🛠️ */}
                    <select 
                        value={status} 
                        onChange={(e) => setStatus(e.target.value)} 
                        required 
                        style={styles.input}
                    >
                        <option value="Todo">Status: To Do (Incomplete)</option>
                        <option value="Pending">Status: Pending</option>
                        <option value="Complete">Status: Complete</option>
                    </select>

                    <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} required style={styles.input}/>

                    <div style={styles.actions}>
                        <button type="button" onClick={onClose} style={styles.cancelButton}>Cancel</button>
                        <button type="submit" disabled={loading} style={styles.submitButton}>
                            {loading ? (isEditing ? 'Saving...' : 'Adding...') : (isEditing ? 'Save Changes' : 'Add Task')}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
/*
const styles = {
    overlay: { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 },
    modal: { 
        backgroundColor: 'white', 
        padding: '30px', 
        borderRadius: '10px', 
        width: '95%', 
        maxWidth: '500px', 
        maxHeight: '90%', 
        overflowY: 'auto',
        boxShadow: '0 5px 15px rgba(0,0,0,0.3)' 
    },
    title: { borderBottom: '2px solid #28a745', paddingBottom: '10px', marginBottom: '20px', color: '#28a745' },
    form: { display: 'flex', flexDirection: 'column' },
    input: { padding: '10px', margin: '8px 0', borderRadius: '5px', border: '1px solid #ccc', resize: 'none' },
    actions: { display: 'flex', justifyContent: 'flex-end', marginTop: '20px' },
    cancelButton: { padding: '10px 15px', marginRight: '10px', border: '1px solid #ccc', borderRadius: '5px', cursor: 'pointer', backgroundColor: '#eee' },
    submitButton: { padding: '10px 15px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' },
    errorText: { color: 'red', marginBottom: '10px' }
};
*/
// ... (داخل TaskFormModal.jsx)

const styles = {
    overlay: { 
        position: 'fixed', 
        top: 0, 
        left: 0, 
        right: 0, 
        bottom: 0, 
        backgroundColor: 'rgba(0,0,0,0.5)', 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        zIndex: 1000 
    },
    modal: { 
        backgroundColor: 'white', 
        padding: '30px', 
        borderRadius: '10px', 
        width: '95%', // 👈 يضمن عدم تجاوز 95% من عرض الشاشة
        maxWidth: '500px', 
        maxHeight: '90%', 
        overflowY: 'auto', // لضمان التمرير في حال زيادة المحتوى
        boxShadow: '0 5px 15px rgba(0,0,0,0.3)' 
    },
    // ... بقية التنسيقات
};

export default TaskFormModal;