import React from 'react';

interface SkeletonProps {
  className?: string;
}

/**
 * Full-bleed Hero photograph skeleton — matches hero viewport dimensions to eliminate CLS.
 */
export const HeroImageSkeleton: React.FC<SkeletonProps> = ({ className = '' }) => (
  <div
    aria-hidden="true"
    className={`absolute inset-0 skeleton-shimmer bg-[#1C1C1C] ${className}`}
  >
    <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-[#111111]/40" />
  </div>
);

/**
 * Facility photograph skeleton — matches asymmetrical facility container proportions.
 */
export const FacilityImageSkeleton: React.FC<SkeletonProps> = ({
  className = 'aspect-[4/3]',
}) => (
  <div
    aria-hidden="true"
    className={`w-full h-full skeleton-shimmer rounded-2xl border border-[#A6A19A]/12 ${className}`}
  />
);

/**
 * Editorial / Gallery photograph skeleton — matches portrait or landscape gallery ratios.
 */
export const GalleryImageSkeleton: React.FC<SkeletonProps> = ({
  className = 'aspect-[4/5]',
}) => (
  <div
    aria-hidden="true"
    className={`w-full h-full skeleton-shimmer rounded-2xl border border-[#A6A19A]/12 ${className}`}
  />
);

/**
 * Single Membership card skeleton — mirrors card typography, spacing, and CTA proportions.
 */
export const MembershipCardSkeleton: React.FC<SkeletonProps> = ({ className = '' }) => (
  <div
    aria-hidden="true"
    className={`rounded-2xl bg-[#141414] border border-[#343434] p-7 flex flex-col justify-between min-h-[380px] ${className}`}
  >
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="h-3 w-20 rounded-sm skeleton-shimmer" />
        <div className="h-3 w-16 rounded-sm skeleton-shimmer" />
      </div>

      <div className="space-y-2.5">
        <div className="h-6 w-32 rounded-sm skeleton-shimmer" />
        <div className="h-9 w-36 rounded-sm skeleton-shimmer" />
        <div className="h-3 w-28 rounded-sm skeleton-shimmer" />
      </div>

      <div className="space-y-3 pt-5 border-t border-[#343434]">
        <div className="h-3.5 w-full rounded-sm skeleton-shimmer" />
        <div className="h-3.5 w-5/6 rounded-sm skeleton-shimmer" />
        <div className="h-3.5 w-4/5 rounded-sm skeleton-shimmer" />
      </div>
    </div>

    <div className="pt-8">
      <div className="h-11 w-full rounded-full skeleton-shimmer" />
    </div>
  </div>
);

/**
 * 4-column Membership grid skeleton matching the exact 4-tier layout.
 */
export const MembershipGridSkeleton: React.FC = () => (
  <div
    aria-busy="true"
    aria-label="Loading membership plans"
    className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 pt-14 lg:pt-16"
  >
    {Array.from({ length: 4 }).map((_, i) => (
      <MembershipCardSkeleton key={i} />
    ))}
  </div>
);
