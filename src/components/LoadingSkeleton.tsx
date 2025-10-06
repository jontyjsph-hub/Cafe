interface LoadingSkeletonProps {
  darkMode: boolean;
  type?: 'product' | 'recipe' | 'blog';
}

export default function LoadingSkeleton({ darkMode, type = 'product' }: LoadingSkeletonProps) {
  const baseClass = `animate-pulse rounded-lg ${darkMode ? 'bg-gray-700' : 'bg-gray-200'}`;

  if (type === 'product') {
    return (
      <div className={`rounded-2xl overflow-hidden shadow-xl ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
        <div className={`h-72 ${baseClass}`} />
        <div className="p-6 space-y-4">
          <div className={`h-6 ${baseClass} w-3/4`} />
          <div className={`h-4 ${baseClass} w-1/2`} />
          <div className={`h-4 ${baseClass} w-full`} />
          <div className="flex gap-2">
            <div className={`h-6 ${baseClass} w-16 rounded-full`} />
            <div className={`h-6 ${baseClass} w-16 rounded-full`} />
            <div className={`h-6 ${baseClass} w-16 rounded-full`} />
          </div>
        </div>
      </div>
    );
  }

  if (type === 'recipe') {
    return (
      <div className="space-y-3">
        <div className={`h-64 ${baseClass} rounded-xl`} />
        <div className={`h-5 ${baseClass} w-3/4`} />
        <div className={`h-4 ${baseClass} w-1/2`} />
      </div>
    );
  }

  return (
    <div className={`rounded-2xl overflow-hidden shadow-xl ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
      <div className={`h-56 ${baseClass}`} />
      <div className="p-6 space-y-4">
        <div className={`h-5 ${baseClass} w-3/4`} />
        <div className={`h-4 ${baseClass} w-full`} />
        <div className={`h-4 ${baseClass} w-5/6`} />
        <div className="flex gap-3">
          <div className={`h-3 ${baseClass} w-20`} />
          <div className={`h-3 ${baseClass} w-20`} />
        </div>
      </div>
    </div>
  );
}
