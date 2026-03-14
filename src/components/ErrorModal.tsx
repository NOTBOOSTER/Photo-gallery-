import type { ErrorModalProps } from "../types";

function ErrorModal({ error, onClose }: ErrorModalProps) {
  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-neutral-800 border border-neutral-700 rounded-lg max-w-sm w-full p-5"
        onClick={(e) => e.stopPropagation()}
      >
        <p className="text-rose-400 font-medium mb-1">Couldn't load photos</p>
        <p className="text-neutral-400 text-sm mb-1">{error}</p>
        <p className="text-neutral-500 text-xs mb-5">Check your connection and try again.</p>

        <div className="flex gap-2 justify-end">
          <button
            onClick={onClose}
            className="px-3 py-1.5 rounded border border-neutral-600 text-neutral-300 text-sm hover:bg-neutral-700 transition-colors"
          >
            Close
          </button>
          <button
            onClick={() => window.location.reload()}
            className="px-3 py-1.5 rounded bg-violet-600 text-white text-sm hover:bg-violet-500 transition-colors"
          >
            Retry
          </button>
        </div>
      </div>
    </div>
  );
}

export default ErrorModal;
