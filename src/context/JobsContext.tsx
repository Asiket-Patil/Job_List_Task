import React, { createContext, useContext, useReducer, ReactNode, useMemo } from 'react';
import { Job, JobFilters, JobsState, JobsAction } from '@/types/job';

const initialFilters: JobFilters = {
  paymentVerified: null,
  bidCount: 'all',
};

const initialState: JobsState = {
  jobs: [],
  searchQuery: '',
  filters: initialFilters,
  isLoading: false,
  error: null,
  page: 1,
  hasMore: true,
};

function jobsReducer(state: JobsState, action: JobsAction): JobsState {
  switch (action.type) {
    case 'SET_JOBS':
      return { ...state, jobs: action.payload, page: 1 };
    case 'APPEND_JOBS':
      return { ...state, jobs: [...state.jobs, ...action.payload] };
    case 'SET_SEARCH_QUERY':
      return { ...state, searchQuery: action.payload, page: 1 };
    case 'SET_FILTERS':
      return { ...state, filters: { ...state.filters, ...action.payload }, page: 1 };
    case 'RESET_FILTERS':
      return { ...state, filters: initialFilters, page: 1 };
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload };
    case 'SET_PAGE':
      return { ...state, page: action.payload };
    case 'SET_HAS_MORE':
      return { ...state, hasMore: action.payload };
    default:
      return state;
  }
}

interface JobsContextType {
  state: JobsState;
  dispatch: React.Dispatch<JobsAction>;
  filteredJobs: Job[];
}

const JobsContext = createContext<JobsContextType | undefined>(undefined);

export function JobsProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(jobsReducer, initialState);

  const filteredJobs = useMemo(() => {
    let filtered = [...state.jobs];

    // Filter by search query
    if (state.searchQuery.trim()) {
      const query = state.searchQuery.toLowerCase();
      filtered = filtered.filter(
        (job) =>
          job.title.toLowerCase().includes(query) ||
          job.description.toLowerCase().includes(query) ||
          job.tags.some((tag) => tag.toLowerCase().includes(query))
      );
    }

    // Filter by payment verification
    if (state.filters.paymentVerified !== null) {
      filtered = filtered.filter(
        (job) => job.paymentVerified === state.filters.paymentVerified
      );
    }

    // Filter by bid count
    if (state.filters.bidCount !== 'all') {
      filtered = filtered.filter((job) => {
        switch (state.filters.bidCount) {
          case 'low':
            return job.bidCount <= 5;
          case 'medium':
            return job.bidCount > 5 && job.bidCount <= 20;
          case 'high':
            return job.bidCount > 20;
          default:
            return true;
        }
      });
    }

    return filtered;
  }, [state.jobs, state.searchQuery, state.filters]);

  return (
    <JobsContext.Provider value={{ state, dispatch, filteredJobs }}>
      {children}
    </JobsContext.Provider>
  );
}

export function useJobs() {
  const context = useContext(JobsContext);
  if (context === undefined) {
    throw new Error('useJobs must be used within a JobsProvider');
  }
  return context;
}
