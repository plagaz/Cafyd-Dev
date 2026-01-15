export const Newsletter = () => {
  return (
    <section className="px-6 lg:px-12 py-20 bg-accent overflow-hidden relative">
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <div className="size-20 rounded-3xl bg-primary mx-auto flex items-center justify-center mb-10 shadow-xl shadow-primary/30">
          <span className="material-symbols-outlined text-4xl text-secondary">mail</span>
        </div>
        
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-secondary mb-6 tracking-tight">
          No te pierdas ninguna oportunidad
        </h2>
        <p className="text-lg text-gray-600 mb-12 max-w-2xl mx-auto leading-relaxed">
          Recibe las últimas ofertas de empleo de CAFYD directamente en tu bandeja de entrada. Personaliza tus alertas según tu especialidad.
        </p>

        <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto bg-white p-2 rounded-2xl shadow-lg shadow-gray-200/50">
          <input 
            type="email" 
            placeholder="Tu correo electrónico" 
            className="flex-1 px-4 py-4 border-none focus:ring-0 rounded-xl text-secondary font-medium"
            required
          />
          <button type="submit" className="px-8 py-4 bg-secondary text-white font-black rounded-xl hover:opacity-95 transition-opacity">
            Suscribirse
          </button>
        </form>
      </div>
      
      {/* Decorative patterns */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 -translate-x-1/2 size-96 bg-primary/10 rounded-full blur-[100px]"></div>
      <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/2 size-96 bg-primary/10 rounded-full blur-[100px]"></div>
    </section>
  );
};