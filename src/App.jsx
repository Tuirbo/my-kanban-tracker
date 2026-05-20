import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom';
import { AuthPage } from '@/pages/auth/AuthPage';
import { Dashboard } from '@/pages/dashboard/Dashboard';
import { NotFound } from '@/pages/NotFound';
import { ProtectedRoute } from '@/components/layout/ProtectedRoute';
import { useContext } from 'react';
import { AuthContext } from '@/context/authContext.js';
function App() {
  const { user } = useContext(AuthContext);

  const router = createBrowserRouter([
    {
      path: '/auth',
      element: user ? <Navigate to="/" replace /> : <AuthPage />,
    },
    {
      path: '/',
      element: (
        <ProtectedRoute>
          <Dashboard />
        </ProtectedRoute>
      ),
    },
    {
      path: '*',
      element: <NotFound />,
    },
  ]);

  return <RouterProvider router={router} />;
}
export default App;
