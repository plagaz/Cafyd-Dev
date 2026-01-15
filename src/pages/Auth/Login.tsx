import { FaEnvelope, FaEye, FaGoogle, FaLinkedin } from 'react-icons/fa';
import { HiArrowRight } from 'react-icons/hi';

const Login = () => {
  return (
    <div className="flex min-h-screen">
      {/* Lado Izquierdo - Imagen y Texto */}
      <div className="hidden lg:flex lg:w-1/2 bg-[#0F1419] relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=2070"
            alt="Deportistas"
            className="w-full h-full object-cover opacity-60"
          />
        </div>
        
        <div className="relative z-10 flex flex-col justify-center px-8 md:px-12 lg:px-16 text-white">
          <button className="w-10 h-10 md:w-12 md:h-12 bg-[#1FD482] rounded-full flex items-center justify-center mb-6 md:mb-8 hover:bg-[#1BC374] transition-colors">
            <HiArrowRight className="text-lg md:text-xl text-white" />
          </button>
          
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-3 md:mb-4">
            Conecta con las mejores oportunidades en el deporte.
          </h2>
          
          <p className="text-gray-300 text-base md:text-lg">
            Únete a la mayor comunidad de profesionales de las Ciencias de la Actividad Física y del Deporte.
          </p>
        </div>
      </div>

      {/* Lado Derecho - Formulario */}
      <div className="w-full lg:w-1/2 flex flex-col bg-white p-4 sm:p-6 md:p-8">
        {/* Header - Logo y Ayuda */}
        <div className="flex justify-between items-center mb-6 md:mb-8">
          <div className="flex items-center">
            <div className="w-6 h-6 sm:w-8 sm:h-8 bg-[#1FD482] rounded mr-2"></div>
            <span className="text-xl sm:text-2xl font-bold text-gray-900">SportJobs</span>
          </div>
          <span className="text-xs sm:text-sm text-gray-500">¿Necesitas ayuda?</span>
        </div>

        {/* Contenido del formulario */}
        <div className="flex-1 flex items-center justify-center">
          <div className="w-full max-w-md">
            {/* Título */}
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
            Bienvenido de nuevo
          </h1>
          <p className="text-sm sm:text-base text-gray-500 mb-6 md:mb-8">
            Ingresa tus datos para acceder a tu cuenta.
          </p>

          {/* Tabs */}
          <div className="flex border-b border-gray-200 mb-6">
            <button className="flex-1 pb-3 text-sm font-medium text-[#1FD482] border-b-2 border-[#1FD482]">
              Iniciar Sesión
            </button>
            <button className="flex-1 pb-3 text-sm font-medium text-gray-500 hover:text-gray-700">
              Registrarse
            </button>
          </div>

          {/* Formulario */}
          <form>
            {/* Email */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Correo Electrónico
              </label>
              <div className="relative">
                <input
                  type="email"
                  name="email"
                  placeholder="Introduce tu correo electrónico"
                  className="w-full px-4 py-3 pr-10 border border-gray-300 rounded-lg focus:outline-none focus:border-[#1FD482] focus:ring-1 focus:ring-[#1FD482] transition-colors"
                />
                <FaEnvelope className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
              </div>
            </div>

            {/* Contraseña */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Contraseña
              </label>
              <div className="relative">
                <input
                  type="password"
                  name="password"
                  placeholder="········"
                  className="w-full px-4 py-3 pr-10 border border-gray-300 rounded-lg focus:outline-none focus:border-[#1FD482] focus:ring-1 focus:ring-[#1FD482] transition-colors"
                />
                <button type="button" className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                  <FaEye />
                </button>
              </div>
            </div>

            {/* Recordar contraseña */}
            <div className="flex justify-between items-center mb-6">
              <span className="text-sm text-gray-600">Recordar contraseña</span>
              <a href="#" className="text-sm text-[#1FD482] hover:underline">
                ¿Prefieres la contraseña?
              </a>
            </div>

            {/* Botón Iniciar Sesión */}
            <button
              type="submit"
              className="w-full bg-[#1FD482] text-white font-semibold py-3 rounded-lg hover:bg-[#1BC374] transition-colors mb-6"
            >
              INICIAR SESIÓN
            </button>

            {/* Divider */}
            <div className="relative mb-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">O continúa con</span>
              </div>
            </div>

            {/* Botones Social Login */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <button
                type="button"
                className="flex-1 flex items-center justify-center gap-2 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <FaGoogle className="text-red-500" />
                <span className="text-sm font-medium text-gray-700">Google</span>
              </button>
              <button
                type="button"
                className="flex-1 flex items-center justify-center gap-2 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <FaLinkedin className="text-blue-600" />
                <span className="text-sm font-medium text-gray-700">LinkedIn</span>
              </button>
            </div>
          </form>

          {/* Footer */}
          <div className="mt-6 md:mt-8 text-center text-xs text-gray-500">
            <p className="mb-2">© 2025 Sport Jobs. Todos los derechos reservados.</p>
            <div className="flex justify-center gap-3 sm:gap-4">
              <a href="#" className="hover:text-gray-700">Privacidad</a>
              <a href="#" className="hover:text-gray-700">Términos</a>
              <a href="#" className="hover:text-gray-700">Contacto</a>
            </div>
          </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
