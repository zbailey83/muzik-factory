export enum MediaType {
  YOUTUBE = 'YOUTUBE',
  LOCAL_AUDIO = 'LOCAL_AUDIO',
  LOCAL_VIDEO = 'LOCAL_VIDEO'
}

export interface MediaItem {
  id: string;
  type: MediaType;
  url: string;
  title: string;
  dateAdded: number;
  fileName?: string; // For local files
  duration?: string; // Optional formatted duration string if available
}
