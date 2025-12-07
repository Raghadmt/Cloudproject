import React from 'react';
import { useNavigate } from 'react-router-dom';

function CourseCard({ course }) {
    const navigate = useNavigate();

    const handleViewCourse = () => {
        // سيتم التوجيه لصفحة المهام (جزء الطالب 3)
        navigate(`/course/${course.id}`); 
    };

    return (
        <div style={styles.card} onClick={handleViewCourse}>
            <h3 style={styles.title}>{course.name}</h3>
            <p style={styles.description}>{course.desc}</p>
            <div style={styles.footer}>
                <span style={styles.memberCount}>
                    Members: {course.users ? course.users.length : 0}
                </span>
                <span style={styles.viewButton}>View Tasks &rarr;</span>
            </div>
        </div>
    );
}

const styles = {
    card: {
        padding: '20px',
        backgroundColor: '#fff',
        borderRadius: '8px',
        boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
        cursor: 'pointer',
        transition: 'transform 0.2s',
        minHeight: '150px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between'
    },
    title: {
        fontSize: '1.4rem',
        color: '#041629ff',
        margin: '0 0 10px 0',
    },
    description: {
        fontSize: '0.9rem',
        color: '#666',
        marginBottom: '15px',
    },
    footer: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingTop: '10px',
        borderTop: '1px solid #eee'
    },
    memberCount: {
        fontSize: '0.8rem',
        color: '#999'
    },
    viewButton: {
        fontSize: '0.9rem',
        color: '#0b0a44ff',
        fontWeight: 'bold'
    }
};

export default CourseCard;