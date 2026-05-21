import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom';
import { AuthPage } from '@/pages/auth/ui/AuthPage';
import { Dashboard } from '@/pages/dashboard/Dashboard';
import { NotFound } from '@/pages/not-found/ui/NotFound';
import { ProtectedRoute } from '@/app/providers/ProtectedRoute';
import { useContext } from 'react';
import { AuthContext } from '@/entities/user/model/authContext.jsx';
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
