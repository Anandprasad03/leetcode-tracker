
import { LoaderCircle } from "lucide-react";

function LoadingButton({
  children,
  loading = false,
  disabled = false,
  onClick,
  type = "button",
  className = "",
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={loading || disabled}
      className={`cursor-pointer disabled:cursor-not-allowed disabled:opacity-60 ${className}`}
    >
      {loading ? (
        <span className="flex items-center justify-center gap-2">
          <LoaderCircle className="animate-spin" size={18} />
          Loading...
        </span>
      ) : (
        children
      )}
    </button>
  );
}

export default LoadingButton;
