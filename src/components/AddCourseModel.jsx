import React, { useState } from 'react';
import { AddCourse } from '../services/dataService';
import { auth } from '../firebase'; // لجلب معلومات المستخدم المالك

function AddCourseModal({ isOpen, onClose, onCourseAdded }) {
    const [name, setName] = useState('');
    const [desc, setDesc] = useState('');
    const [userEmails, setUserEmails] = useState(''); // لبريد الأعضاء مفصولة بفواصل
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    
    if (!isOpen) return null;

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        const user = auth.currentUser;
        if (!user) {
            setError('User not logged in.');
            setLoading(false);
            return;
        }

        // فصل الإيميلات وتنقيتها
        const emails = userEmails.split(',').map(email => email.trim()).filter(email => email !== '');
        
        const courseInfo = {
            name,
            desc,
            users: emails, // قائمة الإيميلات
            owner: user.email, // بريد المالك الحالي
        };

        const success = await AddCourse(courseInfo);
        setLoading(false);

        if (success) {
            onCourseAdded(); // تحديث قائمة المقررات في لوحة القيادة
            onClose(); // إغلاق النموذج
            setName('');
            setDesc('');
            setUserEmails('');
        } else {
            setError('Failed to add course. Please try again.');
        }
    };

    return (
        <div style={styles.overlay}>
            <div style={styles.modal}>
                <h3 style={styles.title}>Add New Course</h3>
                
                {error && <p style={styles.errorText}>{error}</p>}
                
                <form onSubmit={handleSubmit} style={styles.form}>
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Course Name (e.g., Software Engineering)"
                        required
                        style={styles.input}
                    />
                    <textarea
                        value={desc}
                        onChange={(e) => setDesc(e.target.value)}
                        placeholder="Course Description"
                        rows="3"
                        required
                        style={styles.input}
                    />
                    <input
                        type="text"
                        value={userEmails}
                        onChange={(e) => setUserEmails(e.target.value)}
                        placeholder="Members' Emails (comma separated: a@a.com, b@b.com)"
                        style={styles.input}
                    />

                    <div style={styles.actions}>
                        <button type="button" onClick={onClose} style={styles.cancelButton}>
                            Cancel
                        </button>
                        <button type="submit" disabled={loading} style={styles.submitButton}>
                            {loading ? 'Adding...' : 'Add Course'}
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
    title: { borderBottom: '2px solid #061322ff', paddingBottom: '10px', marginBottom: '20px' },
    form: { display: 'flex', flexDirection: 'column' },
    input: { padding: '10px', margin: '8px 0', borderRadius: '5px', border: '1px solid #ccc', resize: 'none' },
    actions: { display: 'flex', justifyContent: 'flex-end', marginTop: '20px' },cancelButton: { padding: '10px 15px', marginRight: '10px', border: '1px solid #ccc', borderRadius: '5px', cursor: 'pointer', backgroundColor: '#eee' },
    submitButton: { padding: '10px 15px', backgroundColor: '#051322ff', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' },
    errorText: { color: 'red', marginBottom: '10px' }
};

export default AddCourseModal;