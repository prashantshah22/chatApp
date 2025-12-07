import {
  AfterViewChecked,
  Component,
  ElementRef,
  inject,
  ViewChild,
  viewChild,
} from '@angular/core';
import { ChatService } from '../../services/chat';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { AuthService } from '../../services/auth-service';
import { DatePipe } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-chat-box',
  imports: [MatProgressSpinner, DatePipe, MatIconModule],
  templateUrl: './chat-box.html',
  styles: [
    `
      .chat-box {
        scroll-behavior: smooth;
        overflow: hidden;
        padding: 10px;
        background-color: #f5f5f5;
        display: flex;
        flex-direction: column;
        box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
        height: 75dvh;
        border-radius: 5px;
        overflow-y: scroll;
      }
    `,
  ],
})
export class ChatBox implements AfterViewChecked {
  @ViewChild('chatBox', { read: ElementRef }) public chatBox?: ElementRef;
  chatService = inject(ChatService);
  authService = inject(AuthService);
  private pageNumber = 2;
  loadMoreMessage() {
    this.pageNumber++;
    this.chatService.loadMessages(this.pageNumber);
    this.scrollToTop();
  }
  ngAfterViewChecked(): void {
    if (this.chatService.autoScrollEnabled()) {
      this.scrollToBottom();
    }
  }
  scrollToBottom() {
    this.chatService.autoScrollEnabled.set(true);
    this.chatBox?.nativeElement.scrollTo({
      top: this.chatBox!.nativeElement.scrollHeight,
      behavior: 'smooth',
    });
  }

  scrollToTop() {
    this.chatService.autoScrollEnabled.set(false);
    this.chatBox?.nativeElement.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  }

  isImage(fileType: string | null | undefined): boolean {
    return fileType?.startsWith('image/') || false;
  }

  getFileIcon(fileType: string | null | undefined): string {
    if (!fileType) return 'insert_drive_file';
    if (fileType.startsWith('image/')) return 'image';
    if (fileType.startsWith('video/')) return 'videocam';
    if (fileType.startsWith('audio/')) return 'audiotrack';
    if (fileType.includes('pdf')) return 'picture_as_pdf';
    if (fileType.includes('zip') || fileType.includes('rar')) return 'folder_zip';
    return 'insert_drive_file';
  }

  formatFileSize(bytes: number | null | undefined): string {
    if (!bytes) return '';
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(2) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
  }
}
