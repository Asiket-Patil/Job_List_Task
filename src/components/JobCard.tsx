import { Clock, Users, DollarSign, CheckCircle2, MapPin, Star, TrendingUp } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Job } from '@/types/job';
import { cn } from '@/lib/utils';

interface JobCardProps {
  job: Job;
  index?: number;
}

export function JobCard({ job, index = 0 }: JobCardProps) {
  return (
    <Card
      className={cn(
        "group relative overflow-hidden border border-border bg-card hover:shadow-card-hover hover:border-primary/30 transition-all duration-300 animate-fade-in",
        "hover:-translate-y-1"
      )}
      style={{ animationDelay: `${index * 50}ms` }}
    >
      {/* Payment Verified Badge */}
      {job.payment_verified && (
        <div className="absolute top-4 right-4">
          <Badge variant="secondary" className="bg-success/10 text-success border-success/20 gap-1">
            <CheckCircle2 className="h-3 w-3" />
            Verified
          </Badge>
        </div>
      )}

      <CardHeader className="pb-3">
        <div className="space-y-2">
          <h3 className="font-semibold text-lg text-foreground leading-tight pr-20 group-hover:text-primary transition-colors line-clamp-2">
            {job.title}
          </h3>
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <span className="font-medium text-foreground">{job.employer?.username}</span>
            </span>
            {job.employer?.review_score && (
              <span className="flex items-center gap-1">
                <Star className="h-3.5 w-3.5 fill-warning text-warning" />
                {job.employer.review_score}
              </span>
            )}
            {job.employer?.country && (
              <span className="flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5" />
                {job.employer.country}
              </span>
            )}
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
          {job.preview_description || job.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5">
          {job.skills?.slice(0, 4).map((skill: any) => (
            <Badge
              key={skill.id}
              variant="secondary"
              className="text-xs font-normal bg-secondary/50 hover:bg-secondary transition-colors"
            >
              {skill.name} {skill.category?.name ? `(${skill.category.name})` : ""}
            </Badge>
          ))}
          {job.skills && job.skills.length > 4 && (
            <Badge variant="outline" className="text-xs font-normal">
              +{job.skills.length - 4}
            </Badge>
          )}
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3 pt-2">
          <div className="flex items-center gap-2 text-sm">
            {/* <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10">
              <DollarSign className="h-4 w-4 text-primary" />
            </div>
            <div className="flex flex-col">
              <span className="text-xs text-muted-foreground">Budget</span>
              <span className="font-semibold text-foreground">
                ${job.budget?.minimum_amount ?? 0} - ${job.budget?.maximum_amount ?? 0}
              </span>
            </div> */}
          </div>
          <div className="flex items-center gap-2 text-sm">
            {/* <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-secondary">
              <Users className="h-4 w-4 text-muted-foreground" />
            </div>
            <div className="flex flex-col">
              <span className="text-xs text-muted-foreground">Bids</span>
              <span className="font-semibold text-foreground">{job.bids ?? 0}</span>
            </div> */}
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-3 border-t border-border">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="h-4 w-4" />
            <span>{job.time_remaining}</span>
          </div>
          {job.seoScore && (
            <div className="flex items-center gap-1.5 text-sm">
              <TrendingUp className="h-4 w-4 text-success" />
              <span className="font-medium text-success">{job.seoScore}%</span>
              <span className="text-muted-foreground text-xs">SEO</span>
            </div>
          )}
          <span className="text-xs text-muted-foreground">{job.submitdate}</span>
        </div>
      </CardContent>
    </Card>
  );
}
