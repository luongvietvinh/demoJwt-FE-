import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import LoginHeader from './components/LoginHeader';
import LoginForm from './components/LoginForm';
import SecurityBadges from './components/SecurityBadges';
import CredentialsHelper from './components/CredentialsHelper';

const LoginPage = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is already authenticated
    const user = localStorage.getItem('user');
    if (user) {
      try {
        const userData = JSON.parse(user);
        if (userData?.isAuthenticated) {
          navigate('/dashboard');
        }
      } catch (error) {
        // Clear invalid user data
        localStorage.removeItem('user');
      }
    }
  }, [navigate]);

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-lg">
        {/* Main Login Card */}
        <div className="bg-card border border-border rounded-xl shadow-lg p-8">
          {/* Header Section */}
          <LoginHeader />

          {/* Login Form */}
          <LoginForm />

          {/* Demo Credentials Helper */}
          <CredentialsHelper />

          {/* Security Badges */}
          <SecurityBadges />
        </div>

        {/* Footer */}
        <div className="text-center mt-6">
          <p className="text-xs text-muted-foreground">
            © {new Date()?.getFullYear()} ConstructPro. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;