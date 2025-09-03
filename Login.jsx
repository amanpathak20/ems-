import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./login.css";
import { loginUser } from "../services/authentication";
import { myContext } from '../../../context/MyContext';

export default function Login() {
    const { user, setUser } = useContext(myContext);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        try {
            const res = await loginUser(email, password);
            setUser(res);
            if (res) {
                navigate("/");
            }
        } catch (err) {
            if (err.code === 'auth/invalid-credential') {
                setError('Invalid email or password. Please try again.');
            } else {
                setError('An unexpected error occurred. Please try again later.');
                console.error("Firebase Error:", err);
            }
        }
    };

    return (
        <div className="login">
            <div className="nav-header">
                <Link to="/">
                    <img
                        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJAVgEZdN3i24u5KqiegG9MCyzQPyAgKvmMw&s"
                        className="header-logo"
                        alt="LeftOver"
                    />
                </Link>
            </div>
            <div className="login-cont">
                <div className="container d-flex justify-content-center align-items-center mt-2">
                    <form
                        className="login-form p-1 rounded-2 h-50"
                        id="loginForm"
                        onSubmit={handleSubmit}
                    >
                        <h2 className="text-center fw-bold">Welcome to EMS</h2>
                        <div className="mb-3">
                            <label htmlFor="email" className="form-label">
                                Email address
                            </label>
                            <input
                                type="email"
                                className="form-control"
                                id="email"
                                name="email"
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>
                        <div className="mb-3">
                            <label htmlFor="password" className="form-label">
                                Password
                            </label>
                            <input
                                type="password"
                                className="form-control"
                                name="password"
                                id="password"
                                onChange={(e) => setPassword(e.target.value)}
                            />
                            {error && <div className="text-danger mt-1">{error}</div>}
                        </div>
                        <div className="text-end mb-3">
                            <Link to="/forgot-password" className="text-decoration-none">
                                Forgot password?
                            </Link>
                        </div>
                        <div className="submit-btn-cont d-flex flex-column justify-content-center align-items-center">
                            <button type="submit" className="btn btn-primary w-50">
                                Submit
                            </button>
                            <p className="register-cont1 mt-3">
                                {"Don't have an account?"}
                                <Link to="/register">Register</Link>
                            </p>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}