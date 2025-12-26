import { useState, useEffect } from 'react';
import { Search, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useJobs } from '@/context/JobsContext';
import { useDebounce } from '@/hooks/useDebounce';

export function SearchBar() {
  const { state, dispatch } = useJobs();
  const [inputValue, setInputValue] = useState(state.searchQuery);
  const debouncedValue = useDebounce(inputValue, 300);

  useEffect(() => {
    dispatch({ type: 'SET_SEARCH_QUERY', payload: debouncedValue });
  }, [debouncedValue, dispatch]);

  const handleClear = () => {
    setInputValue('');
    dispatch({ type: 'SET_SEARCH_QUERY', payload: '' });
  };

  return (
    <div className="relative w-full max-w-2xl">
      <div className="relative">
        <Search 
          className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" 
          aria-hidden="true"
        />
        <Input
          type="text"
          placeholder="Search jobs by title, skill, or keyword..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          className="pl-12 pr-12 h-12 text-base rounded-xl border-2 border-border bg-card shadow-card focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
          aria-label="Search jobs"
        />
        {inputValue && (
          <Button
            variant="ghost"
            size="sm"
            onClick={handleClear}
            className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 p-0 rounded-full hover:bg-muted"
            aria-label="Clear search"
          >
            <X className="h-4 w-4" />
          </Button>
        )}
      </div>
      {state.searchQuery && (
        <p className="mt-2 text-sm text-muted-foreground">
          Showing results for "<span className="font-medium text-foreground">{state.searchQuery}</span>"
        </p>
      )}
    </div>
  );
}
