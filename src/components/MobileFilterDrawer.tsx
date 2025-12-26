import { Filter, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { FilterSidebar } from './FilterSidebar';
import { useJobs } from '@/context/JobsContext';
import { Badge } from '@/components/ui/badge';

export function MobileFilterDrawer() {
  const { state } = useJobs();
  
  const activeFilterCount = [
    state.filters.paymentVerified !== null,
    state.filters.bidCount !== 'all',
  ].filter(Boolean).length;

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button 
          variant="outline" 
          className="lg:hidden gap-2"
          aria-label="Open filters"
        >
          <Filter className="h-4 w-4" />
          Filters
          {activeFilterCount > 0 && (
            <Badge 
              variant="secondary" 
              className="ml-1 h-5 w-5 p-0 flex items-center justify-center rounded-full bg-primary text-primary-foreground text-xs"
            >
              {activeFilterCount}
            </Badge>
          )}
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-80 p-0">
        <SheetHeader className="p-6 pb-0">
          <SheetTitle>Filters</SheetTitle>
        </SheetHeader>
        <div className="p-6">
          <FilterSidebar />
        </div>
      </SheetContent>
    </Sheet>
  );
}
