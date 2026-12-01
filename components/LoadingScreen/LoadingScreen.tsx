type LoadingScreenProps = {
  fullScreen?: boolean;
  label?: string;
  className?: string;
};

export function LoadingScreen({
  fullScreen = false,
  label = "Carregando...",
  className = "",
}: LoadingScreenProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`flex w-full flex-1 items-center justify-center px-10 py-16 
        ${fullScreen ? "fixed inset-0 z-50 bg-background" : ""}
        ${className}`}
    >
      <div className="h-1 w-full max-w-90 overflow-hidden rounded-full bg-border">
        <div className="h-full w-1/4 rounded-full bg-primary animate-loading-bar motion-reduce:animate-none" />
      </div>
      <span className="sr-only">{label}</span>
    </div>
  );
}
