import { POPULAR_CATEGORIES } from '../../data/constantes';

export const Hero = () => {
  return (
    <section className="relative pt-16 pb-12 px-6 lg:px-12 flex flex-col items-center">
      <div className="max-w-4xl w-full text-center flex flex-col items-center gap-8">
        
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-green-700 text-[11px] font-black uppercase tracking-widest">
          <span className="size-1.5 rounded-full bg-primary animate-pulse"></span>
          +150 Ofertas nuevas esta semana
        </div>

        {/* Headlines */}
        <div className="space-y-4">
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-black leading-[1.1] tracking-tight text-secondary">
            Encuentra tu próximo <br />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-green-600">reto en el deporte</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            El portal de empleo líder para profesionales de Ciencias de la Actividad Física y del Deporte. Conectamos talento con gimnasios, clubes y escuelas.
          </p>
        </div>

        {/* Search Bar Container */}
        <div className="w-full bg-white rounded-3xl p-3 shadow-2xl shadow-gray-200 border border-gray-100">
          <form className="flex flex-col md:flex-row gap-2">
            
            {/* Search Input */}
            <div className="flex-2 flex items-center px-4 py-3 md:py-4 bg-gray-50 rounded-2xl border border-transparent focus-within:border-primary/50 focus-within:bg-white transition-all">
              <span className="material-symbols-outlined text-gray-400 mr-3">search</span>
              <input 
                type="text" 
                placeholder="Cargo, palabra clave o empresa..." 
                className="w-full bg-transparent border-none focus:ring-0 text-secondary placeholder-gray-400 font-medium"
              />
            </div>

            {/* Location Dropdown */}
            <div className="hidden md:flex flex-1 items-center px-4 py-4 bg-gray-50 rounded-2xl cursor-pointer hover:bg-gray-100 transition-colors border border-transparent">
              <span className="material-symbols-outlined text-gray-400 mr-2">location_on</span>
              <span className="text-gray-500 font-semibold text-sm">Ubicación</span>
              <span className="material-symbols-outlined text-gray-400 ml-auto text-xl">expand_more</span>
            </div>

            {/* Job Type Dropdown */}
            <div className="hidden md:flex flex-1 items-center px-4 py-4 bg-gray-50 rounded-2xl cursor-pointer hover:bg-gray-100 transition-colors border border-transparent">
              <span className="material-symbols-outlined text-gray-400 mr-2">work</span>
              <span className="text-gray-500 font-semibold text-sm">Tipo de Puesto</span>
              <span className="material-symbols-outlined text-gray-400 ml-auto text-xl">expand_more</span>
            </div>

            {/* Submit Button */}
            <button type="submit" className="md:px-10 py-4 bg-primary hover:bg-opacity-90 text-secondary font-black text-base rounded-2xl shadow-xl shadow-primary/25 transition-all">
              Buscar
            </button>
          </form>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap items-center justify-center gap-2 mt-2">
          <span className="text-sm font-bold text-gray-400 mr-2">Populares:</span>
          {POPULAR_CATEGORIES.map((cat) => (
            <button 
              key={cat} 
              className="px-4 py-1.5 rounded-full bg-white border border-gray-200 text-xs font-semibold text-gray-600 hover:border-primary hover:text-primary transition-all shadow-sm"
            >
              {cat}
            </button>
          ))}
        </div>

      </div>
    </section>
  );
};