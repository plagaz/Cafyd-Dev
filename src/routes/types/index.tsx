import { RouteObject } from 'react-router-dom';
import { publicRoutes } from './Public';
import { privateRoutes } from './PrivateRoutes';

// Exportar todas las rutas
export const allRoutes: RouteObject[] = [
  ...publicRoutes,
  ...privateRoutes,
  // Ruta 404
  {
    path: '*',
    element: (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h1 className="text-6xl font-bold text-gray-800">404</h1>
          <p className="text-xl text-gray-600 mt-4">Página no encontrada</p>
          <a href="/" className="text-blue-600 hover:underline mt-4 inline-block">
            Volver al inicio
          </a>
        </div>
      </div>
    )
  }
];

export { publicRoutes, privateRoutes };
