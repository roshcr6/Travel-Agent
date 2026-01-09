// Loading & Skeleton Components - Premium Shimmer Effects

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function LoadingSpinner({ size = 'md', className = '' }: LoadingSpinnerProps) {
  const sizes = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
  };

  return (
    <div className={`${sizes[size]} ${className}`}>
      <svg
        className="animate-spin"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
      >
        <circle
          className="opacity-25"
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          strokeWidth="4"
        />
        <path
          className="opacity-75"
          fill="currentColor"
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
        />
      </svg>
    </div>
  );
}

export function LoadingDots({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center gap-1 ${className}`}>
      <span className="w-2 h-2 bg-current rounded-full animate-pulse" style={{ animationDelay: '0ms' }} />
      <span className="w-2 h-2 bg-current rounded-full animate-pulse" style={{ animationDelay: '150ms' }} />
      <span className="w-2 h-2 bg-current rounded-full animate-pulse" style={{ animationDelay: '300ms' }} />
    </div>
  );
}

export function LoadingBar({ className = '' }: { className?: string }) {
  return (
    <div className={`h-1 w-full bg-premium-gray-700 rounded-full overflow-hidden ${className}`}>
      <div 
        className="h-full bg-premium-accent rounded-full animate-pulse"
        style={{
          animation: 'shimmer 2s ease-in-out infinite',
          width: '30%',
        }}
      />
    </div>
  );
}

interface SkeletonProps {
  className?: string;
  variant?: 'text' | 'circular' | 'rectangular';
  width?: string;
  height?: string;
}

export function Skeleton({
  className = '',
  variant = 'text',
  width,
  height,
}: SkeletonProps) {
  const baseStyles = 'skeleton bg-premium-gray-700 animate-pulse';
  
  const variants = {
    text: 'rounded h-4',
    circular: 'rounded-full',
    rectangular: 'rounded-lg',
  };

  const style: React.CSSProperties = {};
  if (width) style.width = width;
  if (height) style.height = height;

  return (
    <div
      className={`${baseStyles} ${variants[variant]} ${className}`}
      style={style}
    />
  );
}

export function CardSkeleton() {
  return (
    <div className="card-premium p-6 space-y-4">
      <Skeleton variant="text" width="40%" className="h-6" />
      <Skeleton variant="text" width="100%" />
      <Skeleton variant="text" width="100%" />
      <Skeleton variant="text" width="60%" />
      <div className="flex gap-2 mt-4">
        <Skeleton variant="rectangular" width="80px" height="32px" />
        <Skeleton variant="rectangular" width="100px" height="32px" />
      </div>
    </div>
  );
}

export function TaskSkeleton() {
  return (
    <div className="flex items-start gap-4 p-4">
      <Skeleton variant="circular" width="20px" height="20px" />
      <div className="flex-1 space-y-2">
        <Skeleton variant="text" width="80%" />
        <Skeleton variant="text" width="40%" className="h-3" />
      </div>
    </div>
  );
}

interface LoadingStateProps {
  message?: string;
  children?: React.ReactNode;
}

export function LoadingState({ message = 'Loading...', children }: LoadingStateProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] gap-4">
      <LoadingSpinner size="lg" className="text-premium-accent" />
      <p className="text-premium-light-secondary text-lg">{message}</p>
      {children}
    </div>
  );
}

export function FullPageLoading() {
  return (
    <div className="fixed inset-0 bg-premium-black z-50 flex items-center justify-center">
      <div className="text-center space-y-6">
        <div className="relative">
          <LoadingSpinner size="lg" className="text-premium-accent" />
          <div className="absolute inset-0 glow-accent blur-xl" />
        </div>
        <h2 className="text-2xl font-semibold text-white">
          Processing your travel plan
        </h2>
        <LoadingDots className="text-premium-accent justify-center" />
      </div>
    </div>
  );
}
