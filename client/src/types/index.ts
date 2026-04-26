export interface Service {
  title: string;
  description: string;
  icon: string;
}

export interface Job {
  id: string;
  title: string;
  location: string;
  employment: string;
  description: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
}
