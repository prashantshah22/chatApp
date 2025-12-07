<<<<<<< HEAD
import { inject, Injectable, signal } from '@angular/core';
import { AuthService } from './auth-service';
import { User } from '../models/user';
import { HubConnection, HubConnectionBuilder, HubConnectionState } from '@microsoft/signalr';
import { Message } from '../models/message';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
=======
import { Injectable } from '@angular/core';
>>>>>>> a404c1fa6181643d463c0ba8479dff5a4944498e

@Injectable({
  providedIn: 'root',
})
<<<<<<< HEAD
export class ChatService {
  private authService = inject(AuthService);
  private http = inject(HttpClient);
  private hubUrl = 'http://localhost:5000/hubs/chat';
  private apiUrl = 'http://localhost:5000/api';
  onlineUsers = signal<User[]>([]);
  currentOpenedChat = signal<User | null>(null);
  chatMessages = signal<Message[]>([]);
  isLoading = signal<boolean>(true);
  autoScrollEnabled = signal<boolean>(true);
  private hubConnection?: HubConnection;

  startConnection(token: string, senderId?: string) {
    if (this.hubConnection?.state === HubConnectionState.Connected) return;
    if (this.hubConnection) {
      this.hubConnection.off('ReceiveNewMessage');
      this.hubConnection.off('ReceiveMessageList');
      this.hubConnection.off('OnlineUsers');
      this.hubConnection.off('NotifyTypingToUser');
      this.hubConnection.off('Notify');
    }
    this.hubConnection = new HubConnectionBuilder()
      .withUrl(`${this.hubUrl}?senderId=${senderId || ''}`, {
        accessTokenFactory: () => token,
      })
      .withAutomaticReconnect()
      .build();

    this.hubConnection
      .start()
      .then(() => {
        console.log('Connection started');
      })
      .catch((error) => {
        console.log('Connection or login error', error);
      });
    this.hubConnection!.on('Notify', (user: User) => {
      Notification.requestPermission().then((result) => {
        if (result === 'granted') {
          new Notification('Active Now 🟠', {
            body: user.fullName + ' is online',
            icon: user.profileImage,
          });
        }
      });
    });
    this.hubConnection!.on('OnlineUser', (user: User[]) => {
      this.onlineUsers.update(() =>
        user.filter((user) => user.userName !== this.authService.currentLoggedUser!.userName)
      );
    });
    this.hubConnection!.on('NotifyTypingToUser', (senderUserName) => {
      this.onlineUsers.update((users) =>
        users.map((user) => {
          if (user.userName === senderUserName) {
            user.isTyping = true;
          }
          return user;
        })
      );
      setTimeout(() => {
        this.onlineUsers.update((users) =>
          users.map((user) => {
            if (user.userName === senderUserName) {
              user.isTyping = false;
            }
            return user;
          })
        );
      }, 2000);
    });
    this.hubConnection!.on('ReceiveMessageList', (message) => {
      this.isLoading.update(() => true);
      this.chatMessages.update((messages) => [...message, ...messages]);
      this.isLoading.update(() => false);
    });
    this.hubConnection!.on('ReceiveNewMessage', (message: Message) => {
      let audio = new Audio('assets/notification.mp3');
      audio.play();
      document.title = '(1) New Message';
      this.chatMessages.update((messages) => [...messages, message]);
    });
  }
  disConnectConnection() {
    if (this.hubConnection?.state === HubConnectionState.Connected) {
      this.hubConnection.stop().catch((error) => console.log(error));
    }
  }
  sendMessage(message: string, fileMetadata?: { fileName: string; filePath: string; fileType: string; fileSize: number }) {
    const newMessage: Message = {
      content: message || null,
      senderId: this.authService.currentLoggedUser!.id,
      receiverId: this.currentOpenedChat()?.id!,
      createdDate: new Date().toString(),
      isRead: false,
      id: 0,
      fileName: fileMetadata?.fileName || null,
      filePath: fileMetadata?.filePath || null,
      fileType: fileMetadata?.fileType || null,
      fileSize: fileMetadata?.fileSize || null,
    };
    
    this.chatMessages.update((messages) => [...messages, newMessage]);
    
    this.hubConnection
      ?.invoke('SendMessage', {
        receiverId: this.currentOpenedChat()?.id,
        content: message,
        fileName: fileMetadata?.fileName,
        filePath: fileMetadata?.filePath,
        fileType: fileMetadata?.fileType,
        fileSize: fileMetadata?.fileSize,
      })
      .then((id) => {
        console.log('message send to ', id);
      })
      .catch((err) => {
        console.error(err);
      });
  }
  status(userName: string): string {
    const currentChatUser = this.currentOpenedChat();
    if (!currentChatUser) {
      return 'offline';
    }
    const onlineUser = this.onlineUsers().find((user) => user.userName.trim() === userName.trim());
    return onlineUser?.isTyping ? 'Typing.... ' : this.isUserOnline();
  }
  isUserOnline(): string {
    let onlineUser = this.onlineUsers().find(
      (user) => user.userName === this.currentOpenedChat()?.userName
    );

    return onlineUser?.isOnline ? 'online' : this.currentOpenedChat()!.userName;
  }
  loadMessages(pageNumber: number) {
    this.isLoading.update(() => true);
    this.hubConnection
      ?.invoke('LoadMessage', this.currentOpenedChat()?.id, pageNumber)
      .then()
      .catch()
      .finally(() => {
        this.isLoading.update(() => false);
      });
  }
  notifyTyping() {
    this.hubConnection
      ?.invoke('NotifyTyping', this.currentOpenedChat()?.userName)
      .then((x) => {
        console.log('notify for', x);
      })
      .catch((error) => console.error(error));
  }

  uploadFile(file: File): Observable<any> {
    const formData = new FormData();
    formData.append('file', file);
    
    return this.http.post(`${this.apiUrl}/files/upload`, formData, {
      headers: {
        Authorization: `Bearer ${this.authService.getAccessToken()}`,
      },
    });
  }
=======
export class Chat {
  
>>>>>>> a404c1fa6181643d463c0ba8479dff5a4944498e
}
