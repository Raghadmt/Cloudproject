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
                <h2 style={styles.title}>Sign Up</h2>
                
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
        padding: '40px', 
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
        marginBottom: '20px',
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
        marginTop: '20px',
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
export default Register;

