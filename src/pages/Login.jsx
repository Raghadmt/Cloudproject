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
                <h2 style={styles.title}>Login - StudySync</h2>
                
                {error && <p style={styles.errorText}>{error}</p>}

                <form onSubmit={handleLogin} style={styles.form}>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="University Email"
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
    container: { display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', backgroundColor: '#f4f7f6' },
    formBox: { padding: '40px', backgroundColor: 'white', borderRadius: '10px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', width: '350px', textAlign: 'center' },
    title: { color: '#007bff', marginBottom: '20px' },
    form: { display: 'flex', flexDirection: 'column' },
    input: { padding: '10px', margin: '8px 0', borderRadius: '5px', border: '1px solid #ccc' },
    button: { padding: '12px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', marginTop: '15px' },
    linkText: { marginTop: '15px', fontSize: '14px' },
    link: { color: '#007bff', textDecoration: 'none' },
    errorText: { color: 'red', marginBottom: '10px' }
};

export default Login;
