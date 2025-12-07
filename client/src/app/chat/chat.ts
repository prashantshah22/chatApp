import { Component } from '@angular/core';
import { ChatSidebar } from "../components/chat-sidebar/chat-sidebar";
import { ChatWindow } from "../components/chat-window/chat-window";
<<<<<<< HEAD
import { ChatRightSidebar } from "../components/chat-right-sidebar/chat-right-sidebar";

@Component({
  selector: 'app-chat',
  imports: [ChatSidebar, ChatWindow, ChatRightSidebar],
=======

@Component({
  selector: 'app-chat',
  imports: [ChatSidebar, ChatWindow],
>>>>>>> a404c1fa6181643d463c0ba8479dff5a4944498e
  templateUrl: './chat.html',
  styleUrl: './chat.css',
})
export class Chat {

}
