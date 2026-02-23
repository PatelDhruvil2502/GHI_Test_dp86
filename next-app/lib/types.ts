/**
 * TypeScript interfaces for the File Manager dashboard
 */

export interface FileItem {
  id: number;
  name: string;
  size: string;
  date: string;
  user_name?: string;
}

export interface ApiFilesResponse {
  files?: FileItem[];
  error?: string;
}
