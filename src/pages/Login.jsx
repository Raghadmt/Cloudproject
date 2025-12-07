import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { logInWithEmailAndPassword } from '../services/authService';

function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');

        try {
            const success = await logInWithEmailAndPassword(email, password);
            if (success) {
                navigate('/dashboard'); 
            } else {
                setError('Login failed. Please check your email or password.');
            }
        } catch (err) {
            setError(err.message || 'An unexpected error occurred during login.');
            console.error(err);
        }
    };

    return (
        <div className="login-container" style={styles.container}>
            <div style={styles.formBox}>
                <h2 style={styles.title}>Login</h2>
                
                {error && <p style={styles.errorText}>{error}</p>}

                <form onSubmit={handleLogin} style={styles.form}>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Email"
                        required
                        style={styles.input}
                    />
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Password"
                        required
                        style={styles.input}
                    />

                    <button type="submit" style={styles.button}>
                        Login
                    </button>
                </form>

                <p style={styles.linkText}>
                    Don't have an account? <Link to="/register" style={styles.link}>Register Now</Link>
                </p>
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
        backgroundImage: 'url("/Loginbaskground.jpg")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
    },

    formBox: { 
        padding: '35px', 
        backgroundColor: 'rgba(255, 255, 255, 0.92)', 
        borderRadius: '16px', 
        boxShadow: '0 4px 20px rgba(0,0,0,0.15)', 
        width: '100%',
        maxWidth: '360px', 
        textAlign: 'center',
        backdropFilter: 'blur(6px)'
    },

    title: { 
        color: '#0A2342',
        marginBottom: '18px',
        fontWeight: '700',
        fontSize: '26px'
    },

    form: { 
        display: 'flex', 
        flexDirection: 'column' 
    },

    input: { 
        padding: '12px', 
        margin: '10px 0', 
        borderRadius: '8px', 
        border: '1px solid #90B4E8', 
        backgroundColor: '#F0F6FF',
        fontSize: '15px',
        width: '100%' 
    },

    button: { 
        padding: '12px', 
        backgroundColor: '#0A2342',
        color: 'white', 
        border: 'none', 
        borderRadius: '8px', 
        cursor: 'pointer', 
        marginTop: '18px',
        fontSize: '16px',
        transition: '0.3s',
        width: '100%' 
    },

    linkText: { 
        marginTop: '18px', 
        fontSize: '14px',
        color: '#0A2342'
    },

    link: { 
        color: '#0A2342',
        textDecoration: 'none',
        fontWeight: '600'
    },

    errorText: { 
        color: 'red', 
        marginBottom: '10px',
        fontSize: '14px'
    }
};

export default Login;
