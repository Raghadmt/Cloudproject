import React from 'react';
import { Link } from 'react-router-dom';

function VerificationMessage() {
    return (
        <div style={styles.container}>
            <div style={styles.messageBox}>
                <h2 style={styles.title}>Email Verification Required</h2>
                <p style={styles.text}>
                     Please check your inbox to verify your email and activate your account.
                </p>
                <p style={styles.instruction}>
                   Click the link in the email, then return here to log in.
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
        padding: '20px',
        backgroundImage: 'url("/pic.jpg")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        textAlign: 'center'
    },
    messageBox: { 
        padding: '40px', 
        backgroundColor: 'rgba(255, 255, 255, 0.9)', 
        borderRadius: '16px', 
        boxShadow: '0 6px 15px rgba(0,0,0,0.1)', 
        maxWidth: '450px',
        width: '100%',
        boxSizing: 'border-box'
    },
    title: { 
        color: '#0A2342', 
        marginBottom: '20px', 
        borderBottom: '2px solid #0A2342',
        paddingBottom: '10px',
        fontSize: '24px'
    },
    text: { 
        fontSize: '16px', 
        lineHeight: '1.5', 
        marginBottom: '15px',
        color: '#0A2342'
    },
    instruction: {
        fontSize: '18px',
        fontWeight: 'bold',
        color: '#0A2342',
        marginBottom: '25px'
    },
    buttonLink: { 
        padding: '12px 25px', 
        backgroundColor: '#0A2342', 
        color: 'white', 
        textDecoration: 'none', 
        borderRadius: '8px', 
        display: 'inline-block',
        marginTop: '15px'
    },

    // Media Queries
    '@media (max-width: 480px)': {
        messageBox: {
            padding: '25px'
        },
        title: {
            fontSize: '20px'
        },
        text: {
            fontSize: '14px'
        },
        instruction: {
            fontSize: '16px'
        },
        buttonLink: {
            padding: '10px 20px',
            fontSize: '14px'
        }
    }
};

export default VerificationMessage;
