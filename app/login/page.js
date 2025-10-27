"use client"
import React, { useState } from 'react';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '@/config/FirebaseConfig';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

// Main Application Component
const Login = () => {
    const router = useRouter();
    // State for form inputs
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    // State for submission message and type
    const [message, setMessage] = useState(null);
    const [messageType, setMessageType] = useState('success'); // 'success' or 'error'

    /**
     * Handles the form submission logic.
     * In a real app, this is where you'd call an API for authentication.
     */
    const handleSubmit = async (event) => {
        event.preventDefault();
        setMessage(null); // Clear previous message

        if (password.length < 8) {
            setMessage('Password must be at least 8 characters long.');
            setMessageType('error');
            return;
        }

        // --- Mock Login Logic ---
        console.log('--- Form Submission Data ---');
        console.log('Email:', email);
        console.log('Password:', '*** (hidden)');
        console.log('--------------------------');

        try{
            await signInWithEmailAndPassword(auth, email, password);
        }catch{
            setMessage('Login failed. Please check your credentials and try again or go to register.');
            return;
        }

        // Success feedback
        setMessage('Login successful! Welcome: ' + email);
        setMessageType('success');

        // Reset form inputs after successful mock login
        setEmail('');
        setPassword('');
        // Redirect to dashboard or another page after successful registration
        router.push('/');
    };

    // Determine message box styling based on messageType state
    const messageClasses = messageType === 'error'
        ? 'bg-red-100 text-red-700'
        : 'bg-green-100 text-green-700';

    return (
        <div className="bg-gray-100 min-h-screen flex items-center justify-center p-4 font-sans">

            {/* Login Card Container */}
            <div className="bg-white p-8 sm:p-10 rounded-xl shadow-2xl max-w-md w-full border border-gray-100">

                {/* Header */}
                <h2 className="text-3xl font-extrabold text-gray-800 mb-2 text-center">
                    Welcome Back!
                </h2>
                <p className="text-gray-500 mb-8 text-center">
                    Sign in to continue to your dashboard.
                </p>

                {/* Form */}
                <form onSubmit={handleSubmit}>

                    {/* Email Input Group */}
                    <div className="mb-6">
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                            Email Address (Gmail/Other)
                        </label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            placeholder="you@example.com"
                            autoComplete="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-600 focus:border-blue-600 transition duration-150 ease-in-out"
                        />
                    </div>

                    {/* Password Input Group */}
                    <div className="mb-8">
                        <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                            Password
                        </label>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            placeholder="Enter your password"
                            autoComplete="current-password"
                            required
                            minLength="8"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-600 focus:border-blue-600 transition duration-150 ease-in-out"
                        />
                    </div>

                    {/* Submission Message Box */}
                    {message && (
                        <div
                            id="messageBox"
                            className={`p-3 mb-4 rounded-lg text-sm font-medium ${messageClasses}`}
                            role="alert"
                        >
                            {message}
                        </div>
                    )}

                    {/* Submit Button */}
                    <button
                        type="submit"
                        className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-300 transition duration-150 ease-in-out shadow-md hover:shadow-lg"
                    >
                        Log In
                    </button>

                    {/* Link */}
                    <div className="mt-6 text-center">
                        <Link href={"/register"} className="text-sm text-blue-600 hover:text-blue-800 font-medium">
                            Register
                        </Link>
                    </div>
                </form>
                {/* End Form */}
            </div>
            {/* End Login Card Container */}
        </div>
    );
};

export default Login;
