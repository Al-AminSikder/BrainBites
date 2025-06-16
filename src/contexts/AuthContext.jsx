import React, { createContext, useState, useEffect } from 'react';
import { getAuth, onAuthStateChanged, signInWithPopup, GoogleAuthProvider, signOut, createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
import app from '../firebase/firebase.config.js';
import axios from 'axios';

export const AuthContext = createContext(null);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        try {
            const storedUser = localStorage.getItem('user');
            if (storedUser) {
                setUser(JSON.parse(storedUser));
            }
        } catch (error) {
            console.error("Failed to parse user from localStorage", error);
            localStorage.removeItem('user');
        }
        setLoading(false);
    }, []);

    const handleLoginSuccess = (data) => {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        setUser(data.user);
    };

    const googleLogin = async () => {
        setLoading(true);
        const result = await signInWithPopup(auth, googleProvider);
        const googleUser = result.user;
        const { data } = await axios.post('https://brainbites-server.vercel.app/api/auth/google', {
            name: googleUser.displayName,
            email: googleUser.email,
            photo: googleUser.photoURL,
        });
        handleLoginSuccess(data);
        setLoading(false);
        return data;
    };
    
    const logout = () => {
        setLoading(true);
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setUser(null);
        setLoading(false);
        return signOut(auth);
    };

    const authInfo = {
        user,
        loading,
        setUser,
        googleLogin,
        logout,
        handleLoginSuccess,
    };

    return (
        <AuthContext.Provider value={authInfo}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProvider;