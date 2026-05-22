import { type FC, type ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAppAuth } from '../../hooks/useAppAuth';
import { CircularProgress } from '../ui/Progress';

interface ProtectedRouteProps {
  children: ReactNode;
}

export const ProtectedRoute: FC<ProtectedRouteProps> = ({ children }) => {
  const { isSignedIn, isLoaded } = useAppAuth();
  const location = useLocation();

  // If auth state is still loading, render a beautiful modern loader
  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-[#f0f0ee] flex flex-col items-center justify-center p-6">
        <div className="flex flex-col items-center justify-center p-8 bg-white/60 backdrop-blur-xl rounded-3xl border border-white/20 shadow-xl max-w-sm w-full text-center">
          <CircularProgress value={75} size={70} strokeWidth={6} color="#3b82f6" />
          <h2 className="mt-6 text-base font-bold text-gray-900">Verifying session...</h2>
          <p className="mt-1 text-xs text-gray-500">Securing your career workspace</p>
        </div>
      </div>
    );
  }

  // Redirect to sign in if not authenticated
  if (!isSignedIn) {
    return <Navigate to="/signin" state={{ from: location }} replace />;
  }

  // Otherwise, render authorized content
  return <>{children}</>;
};

export default ProtectedRoute;
