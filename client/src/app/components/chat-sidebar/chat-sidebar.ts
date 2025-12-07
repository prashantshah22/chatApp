<<<<<<< HEAD
import { Component, inject, OnInit } from '@angular/core';
=======
import { Component, inject } from '@angular/core';
>>>>>>> a404c1fa6181643d463c0ba8479dff5a4944498e
import { MatButtonModule } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth-service';
import { TitleCasePipe } from '@angular/common';
<<<<<<< HEAD
import { ChatService } from '../../services/chat';
import { User } from '../../models/user';
import { TypingIndicator } from '../typing-indicator/typing-indicator';

@Component({
  selector: 'app-chat-sidebar',
  imports: [MatButtonModule, MatIcon, MatMenuModule, TitleCasePipe, TypingIndicator],
  templateUrl: './chat-sidebar.html',
  styles: ``,
})
export class ChatSidebar implements OnInit {
  authService = inject(AuthService);
  router = inject(Router);
  chatService = inject(ChatService);
=======

@Component({
  selector: 'app-chat-sidebar',
  imports: [MatButtonModule, MatIcon, MatMenuModule, TitleCasePipe],
  templateUrl: './chat-sidebar.html',
  styles: ``,
})
export class ChatSidebar {
  authService = inject(AuthService);
  router = inject(Router);
>>>>>>> a404c1fa6181643d463c0ba8479dff5a4944498e

  logout() {
    this.authService.LoggedOut();
    this.router.navigate(['/login']);
<<<<<<< HEAD
    this.chatService.disConnectConnection();
  }
  ngOnInit(): void {
    this.chatService.startConnection(this.authService.getAccessToken()!);
  }
  openChatWindow(user: User) {
    this.chatService.currentOpenedChat.set(user);
    this.chatService.chatMessages.set([]);
    this.chatService.loadMessages(1);
=======
>>>>>>> a404c1fa6181643d463c0ba8479dff5a4944498e
  }
}
