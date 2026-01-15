import { JobCard } from './JobCard';
import { JOB_OFFERS } from '../../data/constantes';

export const FeaturedJobs = () => {
  return (
    <section className="px-6 lg:px-12 py-16 max-w-7xl mx-auto w-full">
      <div className="flex items-center justify-between mb-10">
        <h3 className="text-2xl md:text-3xl font-black text-secondary">Ofertas Destacadas</h3>
        <a href="#" className="text-primary font-black text-sm md:text-base hover:underline underline-offset-4">
          Ver todas las ofertas
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {JOB_OFFERS.map((job) => (
          <JobCard key={job.id} job={job} />
        ))}
      </div>

      <div className="flex justify-center mt-16">
        <button className="flex items-center gap-3 px-8 py-4 bg-white border border-gray-200 rounded-2xl text-base font-black text-secondary shadow-sm hover:border-primary hover:text-primary transition-all">
          Cargar más ofertas
          <span className="material-symbols-outlined text-xl">arrow_downward</span>
        </button>
      </div>
    </section>
  );
};
