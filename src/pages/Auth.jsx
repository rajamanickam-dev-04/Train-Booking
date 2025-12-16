import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Auth.css';

export const Login = () => {
    return (
        <div className="auth-page container">
            <div className="auth-card card">
                <h2>Welcome Back</h2>
                <form>
                    <div className="form-group">
                        <label>Email</label>
                        <input type="email" placeholder="Enter your email" />
                    </div>
                    <div className="form-group">
                        <label>Password</label>
                        <input type="password" placeholder="Enter your password" />
                    </div>
                    <button className="btn btn-primary full-width">Login</button>
                </form>
                <p className="auth-footer">
                    Don't have an account? <Link to="/signup">Sign up</Link>
                </p>
            </div>
        </div>
    );
};

export const Signup = () => {
    return (
        <div className="auth-page container">
            <div className="auth-card card">
                <h2>Create Account</h2>
                <form>
                    <div className="form-group">
                        <label>Full Name</label>
                        <input type="text" placeholder="Enter your name" />
                    </div>
                    <div className="form-group">
                        <label>Email</label>
                        <input type="email" placeholder="Enter your email" />
                    </div>
                    <div className="form-group">
                        <label>Password</label>
                        <input type="password" placeholder="Create a password" />
                    </div>
                    <button className="btn btn-primary full-width">Sign Up</button>
                </form>
                <p className="auth-footer">
                    Already have an account? <Link to="/login">Login</Link>
                </p>
            </div>
        </div>
    );
};
