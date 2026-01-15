 export interface JobOffer {
  id: string;
  title: string;
  company: string;
  location: string;
  jobType: string;
  salary?: string;
  categoryIcon: string;
  categoryColor: string;
  postedAt: string;
  isFeatured?: boolean;
  extraTag?: string;
}

export interface NavLink {
  label: string;
  href: string;
}
