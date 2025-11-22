const LoadingSpinner = () => {
  return (
    <div className="fixed inset-0 bg-white bg-opacity-90 flex items-center justify-center z-50">
      <div className="text-center">
        <div className="inline-block animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-green-400"></div>
        <p className="mt-4 text-gray-700 font-semibold">載入中...</p>
      </div>
    </div>
  );
};

export default LoadingSpinner;

