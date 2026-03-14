import { useState, useEffect } from "react";
import type { Photo } from "../types";

interface UseFetchPhotosResult {
  photos: Photo[];
  loading: boolean;
  error: string | null;
}

function useFetchPhotos(): UseFetchPhotosResult {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {

    fetch("https://picsum.photos/v2/list?limit=30")
      .then((res) => {
        if (!res.ok) throw new Error("Could not load photos. Please check your connection and try again.");
        return res.json();
      })
      .then((data: Photo[]) => {
        setPhotos(data);
        setLoading(false);
      })
      .catch((err: Error) => {
        setError(err.message || "Something went wrong while loading photos.");
        setLoading(false);
      });
  }, []);

  return { photos, loading, error };
}

export default useFetchPhotos;
