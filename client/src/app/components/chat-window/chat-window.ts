<<<<<<< HEAD
import { Component, ElementRef, inject, ViewChild } from '@angular/core';
import { ChatService } from '../../services/chat';
import { TitleCasePipe } from '@angular/common';
import { MatIcon } from '@angular/material/icon';
import { FormsModule } from '@angular/forms';
import { ChatBox } from '../chat-box/chat-box';
import { VideoChatService } from '../../services/video-chat';
import { MatDialog } from '@angular/material/dialog';
import { VideoChat } from '../../video-chat/video-chat';

@Component({
  selector: 'app-chat-window',
  imports: [TitleCasePipe, MatIcon, FormsModule, ChatBox],
=======
import { Component } from '@angular/core';

@Component({
  selector: 'app-chat-window',
  imports: [],
>>>>>>> a404c1fa6181643d463c0ba8479dff5a4944498e
  templateUrl: './chat-window.html',
  styles: ``,
})
export class ChatWindow {
<<<<<<< HEAD
  @ViewChild('chatBox') chatContainer?: ElementRef;
  @ViewChild('fileInput') fileInput?: ElementRef<HTMLInputElement>;
  
  dialog = inject(MatDialog);
  chatService = inject(ChatService);
  signalRService = inject(VideoChatService);
  message: string = '';
  selectedFile: File | null = null;
  filePreview: { name: string; size: string; type: string } | null = null;
  isUploading = false;

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.selectedFile = input.files[0];
      this.filePreview = {
        name: this.selectedFile.name,
        size: this.formatFileSize(this.selectedFile.size),
        type: this.selectedFile.type,
      };
    }
  }

  clearFile() {
    this.selectedFile = null;
    this.filePreview = null;
    if (this.fileInput) {
      this.fileInput.nativeElement.value = '';
    }
  }

  formatFileSize(bytes: number): string {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(2) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
  }

  sendMessage() {
    if (!this.message && !this.selectedFile) return;
    
    if (this.selectedFile) {
      this.isUploading = true;
      this.chatService.uploadFile(this.selectedFile).subscribe({
        next: (response) => {
          if (response.isSuccess) {
            const fileData = response.data;
            this.chatService.sendMessage(this.message, {
              fileName: fileData.fileName,
              filePath: fileData.filePath,
              fileType: fileData.fileType,
              fileSize: fileData.fileSize,
            });
            this.message = '';
            this.clearFile();
            this.isUploading = false;
            this.scrollToBottom();
          }
        },
        error: (err) => {
          console.error('File upload failed', err);
          this.isUploading = false;
        },
      });
    } else {
      this.chatService.sendMessage(this.message);
      this.message = '';
      this.scrollToBottom();
    }
  }

  displayDialog(receiverId: string) {
    this.signalRService.remoteUserId = receiverId;
    this.dialog.open(VideoChat, {
      width: '400px',
      height: '600px',
      disableClose: true,
      autoFocus: false,
    });
  }
  
  scrollToBottom() {
    if (this.chatContainer) {
      this.chatContainer.nativeElement.scrollToTop = this.chatContainer.nativeElement.scrollHeight;
    }
  }
=======

>>>>>>> a404c1fa6181643d463c0ba8479dff5a4944498e
}
