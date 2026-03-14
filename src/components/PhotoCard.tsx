import { useState } from "react";
import type { PhotoCardProps } from "../types";

function PhotoCard({ photo, isFavourited, onToggle }: PhotoCardProps) {
  const [imgError, setImgError] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  function handleHeartClick() {
    onToggle(photo);
    setIsAnimating(true);
    setTimeout(() => setIsAnimating(false), 150);
  }

  return (
    <div className="bg-neutral-800 border border-neutral-700 rounded-lg overflow-hidden hover:border-neutral-600 transition-colors">
      <div className="relative h-48">
        {imgError ? (
          <div className="w-full h-full bg-neutral-700 flex flex-col items-center justify-center gap-1">
            <svg
              className="w-7 h-7 text-neutral-500"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"
              />
            </svg>
            <span className="text-neutral-500 text-xs">no image</span>
          </div>
        ) : (
          <img
            src={`https://picsum.photos/id/${photo.id}/400/300`}
            alt={`Photo by ${photo.author}`}
            loading="lazy"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover"
          />
        )}

        <button
          onClick={handleHeartClick}
          className={`absolute top-2 right-2 w-7 h-7 rounded-full flex items-center justify-center transition-all ${
            isAnimating ? "scale-125" : "scale-100"
          } ${
            isFavourited
              ? "bg-rose-900 text-rose-400 border border-rose-700"
              : "bg-neutral-900 text-neutral-400 border border-neutral-700 hover:text-white"
          }`}
        >
          {isFavourited ? (
            <svg className="w-3.5 h-3.5 fill-rose-400" viewBox="0 0 24 24">
              <path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 0 1-.383-.218 25.18 25.18 0 0 1-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0 1 12 5.052 5.5 5.5 0 0 1 16.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 0 1-4.244 3.17 15.247 15.247 0 0 1-.383.219l-.022.012-.007.004-.003.001a.752.752 0 0 1-.704 0l-.003-.001Z" />
            </svg>
          ) : (
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
            </svg>
          )}
        </button>
      </div>

      <div className="p-3 flex items-center justify-between gap-2">
        <div className="min-w-0">
          <p className="text-white text-sm font-medium truncate">{photo.author}</p>
          <p className="text-neutral-500 text-xs">#{photo.id}</p>
        </div>
        {isFavourited && (
          <span className="shrink-0 px-2 py-0.5 rounded text-xs bg-rose-950 text-rose-400 border border-rose-800">
            saved
          </span>
        )}
      </div>
    </div>
  );
}

export default PhotoCard;
