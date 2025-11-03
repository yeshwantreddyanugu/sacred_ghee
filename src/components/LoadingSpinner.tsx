export const LoadingSpinner = () => {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <div className="w-16 h-16 relative animate-spin">
        <div className="absolute inset-0 rounded-full border-4 border-primary/20"></div>
        <div className="absolute inset-0 rounded-full border-4 border-t-primary animate-pulse"></div>
      </div>
      <p className="mt-4 text-muted-foreground">Loading...</p>
    </div>
  );
};
