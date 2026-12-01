import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/Authcontext';

export default function Protectedroutes({ allowedRoles }) {
  const { user, loading, role } = useAuth();

  // 1. Show a daisyUI loader while validating the PHP cookie on refresh
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );
  }

  // 2. If not logged in at all, redirect to the login page
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // 3. If logged in but does not possess the correct role permissions, redirect to home
  if (allowedRoles && !allowedRoles.includes(role)) {
    return <Navigate to="/" replace />; 
  }

  // 4. Authorized! Render the requested child elements/pages
  return <Outlet />;
}
