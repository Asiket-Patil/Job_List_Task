import { useEffect } from 'react';
import { Header } from '@/components/Header';
import { SearchBar } from '@/components/SearchBar';
import { FilterSidebar } from '@/components/FilterSidebar';
import { MobileFilterDrawer } from '@/components/MobileFilterDrawer';
import { JobsGrid } from '@/components/JobsGrid';
import { JobsProvider, useJobs } from '@/context/JobsContext';
import { fetchJobs } from '@/data/mockJobs'; // now only API

function JobListingsContent() {
  const { dispatch } = useJobs();

  useEffect(() => {
    const loadJobs = async () => {
      dispatch({ type: 'SET_LOADING', payload: true });
      try {
        const jobs = await fetchJobs(1, 12); // fetch live jobs
        dispatch({ type: 'SET_JOBS', payload: jobs });
        dispatch({ type: 'SET_LOADING', payload: false });
      } catch (error) {
        dispatch({ type: 'SET_ERROR', payload: 'Failed to fetch jobs.' });
        dispatch({ type: 'SET_LOADING', payload: false });
      }
    };

    loadJobs();
  }, [dispatch]);

  const handleRetry = () => {
    const retry = async () => {
      dispatch({ type: 'SET_ERROR', payload: null });
      dispatch({ type: 'SET_LOADING', payload: true });
      try {
        const jobs = await fetchJobs(1, 12); // retry fetching live jobs
        dispatch({ type: 'SET_JOBS', payload: jobs });
        dispatch({ type: 'SET_LOADING', payload: false });
      } catch (error) {
        dispatch({ type: 'SET_ERROR', payload: 'Failed to fetch jobs.' });
        dispatch({ type: 'SET_LOADING', payload: false });
      }
    };

    retry();
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <section className="border-b border-border bg-gradient-to-b from-primary/5 to-background py-8 lg:py-12">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center mb-8">
            <h1 className="text-3xl lg:text-4xl font-bold text-foreground mb-3">
              Find Your Next Freelance Project
            </h1>
            <p className="text-muted-foreground text-lg">
              Browse thousands of opportunities from clients worldwide
            </p>
          </div>
          <div className="flex justify-center">
            <SearchBar />
          </div>
        </div>
      </section>

      <main className="container py-8">
        <div className="flex gap-8">
          <aside className="hidden lg:block w-72 shrink-0">
            <div className="sticky top-24 p-6 rounded-xl border border-border bg-card">
              <FilterSidebar />
            </div>
          </aside>

          <div className="flex-1 min-w-0">
            {/* Mobile Filter Button */}
            <div className="flex items-center gap-4 mb-6 lg:hidden">
              <MobileFilterDrawer />
            </div>

            <JobsGrid onRetry={handleRetry} />
          </div>
        </div>
      </main>

      <footer className="border-t border-border py-8 mt-12">
        <div className="container text-center text-sm text-muted-foreground">
          <p>© 2024 JobFinder. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default function Index() {
  return (
    <JobsProvider>
      <JobListingsContent />
    </JobsProvider>
  );
}
