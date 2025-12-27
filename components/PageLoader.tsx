export const PageLoader = () => {
  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black">
      <div className="flex flex-col items-center gap-4">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-gray-600 border-t-amber-400"></div>
        <p className="text-gray-400 text-sm tracking-wide">
          Loading website...
        </p>
      </div>
    </div>
  );
};
