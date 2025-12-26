import { useJobs } from '@/context/JobsContext';
import { JobCard } from './JobCard';
import { JobCardSkeleton } from './JobCardSkeleton';
import { EmptyState } from './EmptyState';
import { ErrorState } from './ErrorState';

interface JobsGridProps {
  onRetry?: () => void;
}

export function JobsGrid({ onRetry }: JobsGridProps) {
  const { state, filteredJobs } = useJobs();

  if (state.isLoading && state.jobs.length === 0) {
    return (
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <JobCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (state.error) {
    return <ErrorState message={state.error} onRetry={onRetry} />;
  }

  if (filteredJobs.length === 0) {
    return <EmptyState />;
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Showing <span className="font-medium text-foreground">{filteredJobs.length}</span> job{filteredJobs.length !== 1 ? 's' : ''}
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {filteredJobs.map((job, index) => (
          <JobCard key={job.id} job={job} index={index} />
        ))}
      </div>
      {state.isLoading && (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <JobCardSkeleton key={i} />
          ))}
        </div>
      )}
    </div>
  );
}
