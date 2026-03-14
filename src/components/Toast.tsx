import { useEffect, useState } from "react";
import type { ToastProps } from "../types";

function Toast({ message, type, onViewDetails }: ToastProps) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setShow(true), 10);
    return () => clearTimeout(t);
  }, []);

  return (
    <div
      className={`fixed bottom-4 right-4 z-50 transition-all duration-300 ${
        show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
      }`}
    >
      <div className="bg-neutral-800 border border-neutral-700 rounded-lg px-4 py-3 shadow-lg max-w-xs">
        <p className={`text-sm ${type === "error" ? "text-rose-300" : "text-white"}`}>
          {message}
        </p>
        {type === "error" && (
          <button
            onClick={onViewDetails}
            className="text-xs text-neutral-400 underline mt-1 hover:text-neutral-200 transition-colors"
          >
            view details
          </button>
        )}
      </div>
    </div>
  );
}

export default Toast;
