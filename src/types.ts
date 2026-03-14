export interface Photo {
  id: string;
  author: string;
  download_url: string;
}

export interface ToastState {
  visible: boolean;
  message: string;
  type: "success" | "error";
}

export interface NavbarProps {
  favouriteCount: number;
}

export interface SearchBarProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  resultCount: number;
  totalCount: number;
}

export interface PhotoCardProps {
  photo: Photo;
  isFavourited: boolean;
  onToggle: (photo: Photo) => void;
}

export interface PhotoGridProps {
  photos: Photo[];
  favourites: string[];
  onToggle: (photo: Photo) => void;
}

export interface ToastProps {
  message: string;
  type: "success" | "error";
  onViewDetails: () => void;
}

export interface ErrorModalProps {
  error: string | null;
  onClose: () => void;
}
