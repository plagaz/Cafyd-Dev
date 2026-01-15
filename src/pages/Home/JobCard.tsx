import { JobOffer } from '../../data/tiposdatos';

interface JobCardProps {
  job: JobOffer;
}

export const JobCard = ({ job }: JobCardProps) => {
  const { 
    title, 
    company, 
    location, 
    jobType, 
    salary, 
    categoryIcon, 
    categoryColor, 
    postedAt, 
    isFeatured 
  } = job;

  // Determine styles for featured vs regular
  if (isFeatured) {
    return (
      <div className="group relative flex flex-col p-6 bg-linear-to-br from-secondary to-[#1a3326] rounded-3xl shadow-xl shadow-black/10 text-white overflow-hidden transition-all duration-300 hover:scale-[1.02]">
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full blur-[80px] -mr-10 -mt-10"></div>
        
        <div className="flex items-start justify-between mb-6 relative z-10">
          <div className="size-14 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center text-primary shadow-inner">
            <span className="material-symbols-outlined text-3xl">{categoryIcon}</span>
          </div>
          <span className="px-3 py-1 rounded bg-primary text-secondary text-[10px] font-black uppercase tracking-widest">
            Destacado 
          </span>
        </div>

        <div className="mb-6 relative z-10">
          <h4 className="text-xl font-black mb-1 leading-tight">{title}</h4>
          <p className="text-gray-400 font-bold text-sm">{company}</p>
        </div>

        <div className="flex flex-wrap gap-2 mb-8 relative z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 text-xs font-bold backdrop-blur-sm">
            <span className="material-symbols-outlined text-[14px]">location_on</span> {location}
          </div>
          {salary && (
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 text-xs font-bold backdrop-blur-sm">
              <span className="material-symbols-outlined text-[14px]">payments</span> {salary}
            </div>
          )}
        </div>

        <div className="mt-auto pt-6 border-t border-white/10 flex items-center justify-between relative z-10">
          <span className="text-xs text-gray-400 font-bold">{postedAt}</span>
          <button className="px-6 py-2.5 bg-primary hover:bg-white hover:text-secondary text-secondary font-black text-sm rounded-xl transition-all shadow-lg shadow-primary/20">
            Aplicar
          </button>
        </div>
      </div>
    );
  }

  // Define icon colors mapping
  const colorMap: Record<string, string> = {
    orange: 'bg-orange-50 text-orange-500',
    blue: 'bg-blue-50 text-blue-500',
    purple: 'bg-purple-50 text-purple-500',
    teal: 'bg-teal-50 text-teal-500',
    red: 'bg-red-50 text-red-500',
  };

  return (
    <div className="group flex flex-col p-6 bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-gray-200/50 hover:border-primary/40 transition-all duration-300">
      <div className="flex items-start justify-between mb-6">
        <div className={`size-14 rounded-2xl flex items-center justify-center ${colorMap[categoryColor] || 'bg-gray-50 text-gray-500'}`}>
          <span className="material-symbols-outlined text-3xl">{categoryIcon}</span>
        </div>
        <button className="text-gray-300 hover:text-primary transition-colors">
          <span className="material-symbols-outlined">bookmark</span>
        </button>
      </div>

      <div className="mb-6">
        <h4 className="text-xl font-black text-secondary mb-1 leading-tight group-hover:text-primary transition-colors">{title}</h4>
        <p className="text-gray-500 font-bold text-sm">{company}</p>
      </div>

      <div className="flex flex-wrap gap-2 mb-8">
        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gray-50 text-xs font-bold text-gray-600">
          <span className="material-symbols-outlined text-[14px]">location_on</span> {location}
        </div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gray-50 text-xs font-bold text-gray-600">
          <span className="material-symbols-outlined text-[14px]">schedule</span> {jobType}
        </div>
        {salary && (
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gray-50 text-xs font-bold text-gray-600">
            <span className="material-symbols-outlined text-[14px]">payments</span> {salary}
          </div>
        )}
      </div>

      <div className="mt-auto pt-6 border-t border-gray-50 flex items-center justify-between">
        <span className="text-xs text-gray-400 font-bold">{postedAt}</span>
        <button className="px-6 py-2.5 bg-primary/10 hover:bg-primary text-secondary font-black text-sm rounded-xl transition-all">
          Aplicar
        </button>
      </div>
    </div>
  );
};