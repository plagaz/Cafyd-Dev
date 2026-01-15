import { RouteObject } from 'react-router-dom';

// Rutas privadas (requieren autenticación)
// TODO: Agregar componente ProtectedRoute cuando implementes autenticación
export const privateRoutes: RouteObject[] = [
  {
    path: '/dashboard',
    element: <div className="p-8">Dashboard - Ruta Privada</div>
  },
  {
    path: '/admin',
    element: <div className="p-8">Admin Panel - Ruta Privada</div>
  },
  {
    path: '/profile',
    element: <div className="p-8">Mi Perfil - Ruta Privada</div>
  }
];
