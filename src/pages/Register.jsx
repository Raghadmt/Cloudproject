import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { registerWithEmailAndPassword } from '../services/authService';

function Register() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const success = await registerWithEmailAndPassword(name, email, password);
            setLoading(false);

            if (success) {
                alert('Registration successful! Please check your email to verify your account.');
                navigate('/Verification');
            } else {
                setError('Registration failed. The email might be already in use or the password is too weak.');
            }
        } catch (err) {
            setLoading(false);
            setError(err.message || 'An unexpected error occurred during registration.');
            console.error(err);
        }
    };

    return (
        <div className="register-container" style={styles.container}>
            <div style={styles.formBox}>
                <h2 style={styles.title}>Register New Account</h2>
                
                {error && <p style={styles.errorText}>{error}</p>}

                <form onSubmit={handleRegister} style={styles.form}>
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Full Name"
                        required
                        style={styles.input}
                    />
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
                        placeholder="Password (6+ characters)"
                        required
                        style={styles.input}
                    />

                    <button type="submit" disabled={loading} style={styles.button}>
                        {loading ? 'Registering...' : 'Register'}
                    </button>
                </form>

                <p style={styles.linkText}>
                    Already have an account? <Link to="/login" style={styles.link}>Login</Link>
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

export default Register;
