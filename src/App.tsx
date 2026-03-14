import { useState, useEffect, useReducer, useCallback, useMemo, useRef } from "react";
import type { ToastState, Photo } from "./types";
import useFetchPhotos from "./hooks/useFetchPhotos";
import favouritesReducer, { initFavourites } from "./reducers/favouritesReducer";
import Navbar from "./components/Navbar";
import SearchBar from "./components/SearchBar";
import PhotoGrid from "./components/PhotoGrid";
import LoadingSpinner from "./components/LoadingSpinner";
import Toast from "./components/Toast";
import ErrorModal from "./components/ErrorModal";

function App() {
  const { photos, loading, error } = useFetchPhotos();
  const [favourites, dispatch] = useReducer(favouritesReducer, undefined, initFavourites);
  const [search, setSearch] = useState("");
  const [toast, setToast] = useState<ToastState>({ visible: false, message: "", type: "success" });
  const [showErrorModal, setShowErrorModal] = useState(false);
  const toastTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    localStorage.setItem("favourites", JSON.stringify(favourites));
  }, [favourites]);

  useEffect(() => {
    if (error) {
      // eslint-disable-next-line react-hooks/immutability
      showToast(error, "error");
    }
  }, [error]);

  function showToast(message: string, type: "success" | "error") {
    if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current);
    setToast({ visible: true, message, type });
    toastTimeoutRef.current = setTimeout(() => {
      setToast((prev) => ({ ...prev, visible: false }));
    }, 2500);
  }

  const handleSearchChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
  }, []);

  function handleToggle(photo: Photo) {
    const alreadySaved = favourites.includes(photo.id);
    dispatch({ type: "TOGGLE_FAVOURITE", payload: photo.id });
    showToast(alreadySaved ? "Removed from favourites" : "Added to favourites", "success");
  }

  const filteredPhotos = useMemo(() => {
    if (!search.trim()) return photos;
    return photos.filter((p) =>
      p.author.toLowerCase().includes(search.toLowerCase())
    );
  }, [photos, search]);

  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      <Navbar favouriteCount={favourites.length} />

      <main className="max-w-7xl mx-auto px-4 pt-24 pb-12 flex flex-col gap-8">
        <SearchBar
          value={search}
          onChange={handleSearchChange}
          resultCount={filteredPhotos.length}
          totalCount={photos.length}
        />

        {loading ? (
          <LoadingSpinner />
        ) : (
          <PhotoGrid
            photos={filteredPhotos}
            favourites={favourites}
            onToggle={handleToggle}
          />
        )}
      </main>

      {toast.visible && (
        <Toast
          message={toast.message}
          type={toast.type}
          onViewDetails={() => setShowErrorModal(true)}
        />
      )}

      {showErrorModal && (
        <ErrorModal
          error={error}
          onClose={() => setShowErrorModal(false)}
        />
      )}
    </div>
  );
}

export default App;
