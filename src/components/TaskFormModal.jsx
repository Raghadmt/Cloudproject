import React, { useState, useEffect } from 'react';
import { AddTask, UpdateTask } from '../services/dataService';

function TaskFormModal({ isOpen, onClose, courseId, taskToEdit }) {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [assignedTo, setAssignedTo] = useState('');
    const [dueDate, setDueDate] = useState('');
    const [priority, setPriority] = useState('Medium'); 
    const [status, setStatus] = useState('Todo'); 
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const isEditing = !!taskToEdit;

    useEffect(() => {
        if (taskToEdit) {
            setTitle(taskToEdit.title || '');
            setDescription(taskToEdit.description || '');
            setAssignedTo(taskToEdit.assignedTo || '');
            setPriority(taskToEdit.priority || 'Medium');
            setStatus(taskToEdit.status || (taskToEdit.completed ? 'Complete' : 'Todo'));
            const date = taskToEdit.dueDate ? (new Date(taskToEdit.dueDate.seconds * 1000)).toISOString().split('T')[0] : '';
            setDueDate(date);
        } else {
            setTitle('');
            setDescription('');
            setAssignedTo('');
            setDueDate('');
            setPriority('Medium');
            setStatus('Todo');
        }
        setError('');
    }, [taskToEdit, isOpen]);

    if (!isOpen) return null;

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        const taskData = {
            title,
            description,
            assignedTo,
            dueDate: dueDate ? new Date(dueDate) : null,
            priority,
            status,
            createdAt: isEditing ? taskToEdit.createdAt : new Date(),
        };

        let success = false;

        if (isEditing) {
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
                <h3 style={isEditing ? styles.titleEdit : styles.titleAdd}>
                    {isEditing ? 'Edit Task' : 'Add New Task'}
                </h3>
                {error && <p style={styles.errorText}>{error}</p>}

                <form onSubmit={handleSubmit} style={styles.form}>
                    <input 
                        type="text" 
                        value={title} 
                        onChange={(e) => setTitle(e.target.value)} 
                        placeholder="Task Title" 
                        required 
                        style={styles.input}
                    />
                    <textarea 
                        value={description} 
                        onChange={(e) => setDescription(e.target.value)} 
                        placeholder="Detailed Description" 
                        rows="3" 
                        required 
                        style={styles.input}
                    />
                    <input 
                        type="text" 
                        value={assignedTo} 
                        onChange={(e) => setAssignedTo(e.target.value)} 
                        placeholder="Assigned to (Email or Name)" 
                        style={styles.input}
                    />

                    <select 
                        value={priority} 
                        onChange={(e) => setPriority(e.target.value)} 
                        required 
                        style={styles.select}
                    >
                        <option value="High">High Priority</option>
                        <option value="Medium">Medium Priority</option>
                        <option value="Low">Low Priority</option>
                    </select>

                    <select 
                        value={status} 
                        onChange={(e) => setStatus(e.target.value)} 
                        required 
                        style={styles.select}
                    >
                        <option value="Todo">To Do (Incomplete)</option>
                        <option value="Pending">Pending</option>
                        <option value="Complete">Complete</option>
                    </select>

                    <input 
                        type="date" 
                        value={dueDate} 
                        onChange={(e) => setDueDate(e.target.value)} 
                        required 
                        style={styles.input}
                    />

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
        width: '95%',
        maxWidth: '500px',
        maxHeight: '90%',
        overflowY: 'auto',
        boxShadow: '0 5px 15px rgba(0,0,0,0.3)'
    },
    titleEdit: { 
        borderBottom: '2px solid #0a0d34ff', // أزرق غامق
        paddingBottom: '10px', 
        marginBottom: '20px', 
        color: '#0a0d34ff', // عنوان Edit Task أزرق غامق
        fontWeight: '600',
        fontSize: '1.3rem'
    },
    titleAdd: { 
        borderBottom: '2px solid #0a0d34ff', 
        paddingBottom: '10px', 
        marginBottom: '20px', 
        color: '#0a0d34ff',
        fontWeight: '600',
        fontSize: '1.3rem'
    },
    form: { 
        display: 'flex', 
        flexDirection: 'column' 
    },
    input: { 
        padding: '10px', 
        margin: '8px 0', 
        borderRadius: '5px', 
        border: '1px solid #ccc', 
        resize: 'none' 
    },
    select: {
        padding: '10px',
        margin: '8px 0',
        borderRadius: '5px',
        border: '1px solid #ccc',
        backgroundColor: '#f9f9f9',
        cursor: 'pointer'
    },
    actions: { 
        display: 'flex', 
        justifyContent: 'flex-end', 
        marginTop: '20px' 
    },
    cancelButton: { 
        padding: '10px 15px', 
        marginRight: '10px', 
        border: '1px solid #ccc', 
        borderRadius: '5px', 
        cursor: 'pointer', 
        backgroundColor: '#eee',
        fontWeight: '500'
    },
    submitButton: { 
        padding: '10px 15px', 
        backgroundColor: '#0a0d34ff', // أزرق غامق
        color: 'white', 
        border: 'none', 
        borderRadius: '5px', 
        cursor: 'pointer',
        fontWeight: '600'
    },
    errorText: { 
        color: 'red', 
        marginBottom: '10px' 
    }
};

export default TaskFormModal;
