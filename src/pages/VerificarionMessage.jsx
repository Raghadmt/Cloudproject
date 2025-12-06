import React from 'react';
import { Link } from 'react-router-dom';

function VerificationMessage() {
    return (
        <div style={styles.container}>
            <div style={styles.messageBox}>
                <h2 style={styles.title}>Email Verification Required</h2>
                <p style={styles.text}>
                    Thank you for registering! To activate your account and gain access to StudySync, 
                    please check your inbox (including your spam folder) for a verification link.
                </p>
                <p style={styles.instruction}>
                    Click the link in the email, and then return here to log in.
                </p>
                
                <Link to="/login" style={styles.buttonLink}>
                    Go to Login Page
                </Link>
            </div>
        </div>
    );
}

const styles = {
    container: { 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '100vh', 
        backgroundColor: '#f4f7f6', 
        textAlign: 'center' 
    },
    messageBox: { 
        padding: '50px', 
        backgroundColor: 'white', 
        borderRadius: '10px', 
        boxShadow: '0 6px 15px rgba(0,0,0,0.1)', 
        maxWidth: '450px' 
    },
    title: { 
        color: '#ffc107', 
        marginBottom: '20px', 
        borderBottom: '2px solid #ffc107',
        paddingBottom: '10px'
    },
    text: { 
        fontSize: '16px', 
        lineHeight: '1.5', 
        marginBottom: '15px' 
    },
    instruction: {
        fontSize: '18px',
        fontWeight: 'bold',
        color: '#007bff',
        marginBottom: '30px'
    },
    buttonLink: { 
        padding: '12px 25px', 
        backgroundColor: '#007bff', 
        color: 'white', 
        textDecoration: 'none', 
        borderRadius: '5px', 
        display: 'inline-block',
        marginTop: '20px'
    }
};

export default VerificationMessage;
