import { Search, Filter, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useJobs } from '@/context/JobsContext';

export function EmptyState() {
  const { state, dispatch } = useJobs();
  
  const hasFilters = state.searchQuery || 
    state.filters.paymentVerified !== null || 
    state.filters.bidCount !== 'all';

  const handleReset = () => {
    dispatch({ type: 'SET_SEARCH_QUERY', payload: '' });
    dispatch({ type: 'RESET_FILTERS' });
  };

  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center animate-fade-in">
      <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mb-6">
        {hasFilters ? (
          <Filter className="h-10 w-10 text-muted-foreground" />
        ) : (
          <Search className="h-10 w-10 text-muted-foreground" />
        )}
      </div>
      <h3 className="text-xl font-semibold text-foreground mb-2">
        {hasFilters ? 'No jobs match your criteria' : 'No jobs found'}
      </h3>
      <p className="text-muted-foreground max-w-sm mb-6">
        {hasFilters 
          ? 'Try adjusting your search or filters to find more opportunities.'
          : 'There are no job listings available at the moment. Check back later!'}
      </p>
      {hasFilters && (
        <Button 
          onClick={handleReset}
          variant="outline"
          className="gap-2"
        >
          <RefreshCw className="h-4 w-4" />
          Clear all filters
        </Button>
      )}
    </div>
  );
}
