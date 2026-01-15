export const Footer = () => {
  return (
    <footer className="bg-white pt-24 pb-12 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-12 mb-20">
          <div className="col-span-2 md:col-span-1 lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="size-9 rounded-xl bg-primary flex items-center justify-center text-secondary">
                <span className="material-symbols-outlined text-xl">
                  sports_handball
                </span>
              </div>
              <span className="text-2xl font-black text-secondary tracking-tighter">
                CAFYD
              </span>
            </div>
            <p className="text-gray-500 font-medium text-base mb-8 max-w-xs leading-relaxed">
              Conectando profesionales del deporte con las mejores oportunidades laborales desde 2023.
            </p>
            <div className="flex gap-4">
            <a href="#" className="size-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 hover:text-primary transition-colors">
                <span className="material-symbols-outlined text-xl">public</span>
              </a>
              <a href="#" className="size-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 hover:text-primary transition-colors">
                <span className="material-symbols-outlined text-xl">share</span>
              </a>
            </div>
          </div>
          <div>
            <h5 className="text-sm font-black text-secondary uppercase tracking-widest mb-6">Candidatos</h5>
            <ul className="space-y-4 text-sm font-bold text-gray-500">
              <li><a href="#" className="hover:text-primary transition-colors">Buscar Empleo</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Subir CV</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Alertas de Empleo</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Blog de Carrera</a></li>
            </ul>
          </div>
          <div>
            <h5 className="text-sm font-black text-secondary uppercase tracking-widest mb-6">Empresas</h5>
            <ul className="space-y-4 text-sm font-bold text-gray-500">
              <li><a href="#" className="hover:text-primary transition-colors">Publicar Oferta</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Base de Talentos</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Precios</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Contacto</a></li>
            </ul>
          </div>
          <div>
            <h5 className="text-sm font-black text-secondary uppercase tracking-widest mb-6">Legal</h5>
            <ul className="space-y-4 text-sm font-bold text-gray-500">
              <li><a href="#" className="hover:text-primary transition-colors">Privacidad</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Cookies</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Términos</a></li>
            </ul>
          </div>
        </div>
        <div className="pt-10 border-t border-gray-100 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-sm font-bold text-gray-400">
            © 2024 CAFYD Empleo. Todos los derechos reservados.
          </p>
          <div className="flex items-center gap-2 text-sm font-bold text-gray-400">
            Hecho con <span className="text-red-500">❤️</span> para el deporte
          </div>
        </div>
      </div>
    </footer>
  );
};
