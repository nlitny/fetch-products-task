interface LoadingProps {
  size?: "sm" | "md" | "lg";
  text?: string;
}

const Loading: React.FC<LoadingProps> = ({
  size = "md",
  text = "در حال بارگذاری...",
}) => {
  const sizeClasses = {
    sm: "w-4 h-4",
    md: "w-6 h-6",
    lg: "w-8 h-8",
  };

  return (
    <div className="flex flex-col items-center justify-center space-y-2">
      <div
        className={`animate-spin rounded-full border-2 border-primary-200 border-t-primary-500 ${sizeClasses[size]}`}
      />
      {text && (
        <span className="text-sm text-gray-600 font-medium">{text}</span>
      )}
    </div>
  );
};

export default Loading;
