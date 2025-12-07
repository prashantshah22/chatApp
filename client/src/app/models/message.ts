export interface Message {
  id: number;
  senderId: string | null;
  receiverId: string | null;
  content: string | null;
  createdDate: string;
  isRead: boolean;
  fileName?: string | null;
  filePath?: string | null;
  fileType?: string | null;
  fileSize?: number | null;
}
