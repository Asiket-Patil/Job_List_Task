// export interface Job {
//   id: number;
//   title: string;
//   description: string;
//   budget: {
//     minimum: number;
//     maximum: number;
//   };
//   currency: string;
//   bidCount: number;
//   tags: string[];
//   timeRemaining: string;
//   seoScore?: number;
//   paymentVerified: boolean;
//   postedAt: string;
//   employer: {
//     name: string;
//     rating?: number;
//     country?: string;
//   };
// }

// export interface JobFilters {
//   paymentVerified: boolean | null;
//   bidCount: 'all' | 'low' | 'medium' | 'high';
// }

// export interface JobsState {
//   jobs: Job[];
//   searchQuery: string;
//   filters: JobFilters;
//   isLoading: boolean;
//   error: string | null;
//   page: number;
//   hasMore: boolean;
// }

// export type JobsAction =
//   | { type: 'SET_JOBS'; payload: Job[] }
//   | { type: 'APPEND_JOBS'; payload: Job[] }
//   | { type: 'SET_SEARCH_QUERY'; payload: string }
//   | { type: 'SET_FILTERS'; payload: Partial<JobFilters> }
//   | { type: 'RESET_FILTERS' }
//   | { type: 'SET_LOADING'; payload: boolean }
//   | { type: 'SET_ERROR'; payload: string | null }
//   | { type: 'SET_PAGE'; payload: number }
//   | { type: 'SET_HAS_MORE'; payload: boolean };


export interface Category {
  id: number;
  name: string;
}


export interface Job {
  id: number;
  name: string;
  category: Category;
  activeProjectCount: number | null;
  seoUrl: string;
  seoInfo: string | null;
  local: boolean;
  questions: unknown[] | null;
}


export interface JobFilters {
  categoryId: number | null;
  localOnly: boolean | null;
}


export interface JobsState {
  jobs: Job[];
  searchQuery: string;
  filters: JobFilters;
  isLoading: boolean;
  error: string | null;
  page: number;
  hasMore: boolean;
}



export type JobsAction =
  | { type: 'SET_JOBS'; payload: Job[] }
  | { type: 'APPEND_JOBS'; payload: Job[] }
  | { type: 'SET_SEARCH_QUERY'; payload: string }
  | { type: 'SET_FILTERS'; payload: Partial<JobFilters> }
  | { type: 'RESET_FILTERS' }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'SET_PAGE'; payload: number }
  | { type: 'SET_HAS_MORE'; payload: boolean };

