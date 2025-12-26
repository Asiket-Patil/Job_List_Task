import { CheckCircle2, Circle, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Separator } from '@/components/ui/separator';
import { useJobs } from '@/context/JobsContext';
import { cn } from '@/lib/utils';

interface FilterSidebarProps {
  className?: string;
}

export function FilterSidebar({ className }: FilterSidebarProps) {
  const { state, dispatch } = useJobs();

  const handlePaymentVerifiedChange = (value: string) => {
    let paymentVerified: boolean | null = null;
    if (value === 'verified') paymentVerified = true;
    if (value === 'unverified') paymentVerified = false;
    dispatch({ type: 'SET_FILTERS', payload: { paymentVerified } });
  };

  const handleBidCountChange = (value: string) => {
    dispatch({ 
      type: 'SET_FILTERS', 
      payload: { bidCount: value as 'all' | 'low' | 'medium' | 'high' } 
    });
  };

  const handleReset = () => {
    dispatch({ type: 'RESET_FILTERS' });
  };

  const getPaymentValue = () => {
    if (state.filters.paymentVerified === true) return 'verified';
    if (state.filters.paymentVerified === false) return 'unverified';
    return 'all';
  };

  const hasActiveFilters = 
    state.filters.paymentVerified !== null || 
    state.filters.bidCount !== 'all';

  return (
    <aside className={cn("space-y-6", className)}>
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-foreground">Filters</h2>
        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={handleReset}
            className="h-8 text-sm text-muted-foreground hover:text-foreground"
            aria-label="Reset all filters"
          >
            <RotateCcw className="h-4 w-4 mr-1" />
            Reset
          </Button>
        )}
      </div>

      <Separator />

      {/* Payment Verification Filter */}
      <div className="space-y-3">
        <Label className="text-sm font-medium text-foreground">
          Payment Verification
        </Label>
        <RadioGroup
          value={getPaymentValue()}
          onValueChange={handlePaymentVerifiedChange}
          className="space-y-2"
        >
          <label 
            className="flex items-center gap-3 p-3 rounded-lg cursor-pointer hover:bg-accent transition-colors"
            htmlFor="payment-all"
          >
            <RadioGroupItem value="all" id="payment-all" />
            <span className="text-sm">All Projects</span>
          </label>
          <label 
            className="flex items-center gap-3 p-3 rounded-lg cursor-pointer hover:bg-accent transition-colors"
            htmlFor="payment-verified"
          >
            <RadioGroupItem value="verified" id="payment-verified" />
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-success" />
              <span className="text-sm">Verified Only</span>
            </div>
          </label>
          <label 
            className="flex items-center gap-3 p-3 rounded-lg cursor-pointer hover:bg-accent transition-colors"
            htmlFor="payment-unverified"
          >
            <RadioGroupItem value="unverified" id="payment-unverified" />
            <div className="flex items-center gap-2">
              <Circle className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm">Unverified</span>
            </div>
          </label>
        </RadioGroup>
      </div>

      <Separator />

      {/* Bid Count Filter */}
      <div className="space-y-3">
        <Label className="text-sm font-medium text-foreground">
          Bid Count
        </Label>
        <RadioGroup
          value={state.filters.bidCount}
          onValueChange={handleBidCountChange}
          className="space-y-2"
        >
          <label 
            className="flex items-center gap-3 p-3 rounded-lg cursor-pointer hover:bg-accent transition-colors"
            htmlFor="bid-all"
          >
            <RadioGroupItem value="all" id="bid-all" />
            <span className="text-sm">All</span>
          </label>
          <label 
            className="flex items-center gap-3 p-3 rounded-lg cursor-pointer hover:bg-accent transition-colors"
            htmlFor="bid-low"
          >
            <RadioGroupItem value="low" id="bid-low" />
            <div className="flex flex-col">
              <span className="text-sm">Low Competition</span>
              <span className="text-xs text-muted-foreground">0 - 5 bids</span>
            </div>
          </label>
          <label 
            className="flex items-center gap-3 p-3 rounded-lg cursor-pointer hover:bg-accent transition-colors"
            htmlFor="bid-medium"
          >
            <RadioGroupItem value="medium" id="bid-medium" />
            <div className="flex flex-col">
              <span className="text-sm">Medium Competition</span>
              <span className="text-xs text-muted-foreground">6 - 20 bids</span>
            </div>
          </label>
          <label 
            className="flex items-center gap-3 p-3 rounded-lg cursor-pointer hover:bg-accent transition-colors"
            htmlFor="bid-high"
          >
            <RadioGroupItem value="high" id="bid-high" />
            <div className="flex flex-col">
              <span className="text-sm">High Competition</span>
              <span className="text-xs text-muted-foreground">20+ bids</span>
            </div>
          </label>
        </RadioGroup>
      </div>
    </aside>
  );
}
