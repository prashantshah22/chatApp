<<<<<<< HEAD
import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { VideoChatService } from './services/video-chat';
import { AuthService } from './services/auth-service';
import { MatDialog } from '@angular/material/dialog';
import { VideoChat } from './video-chat/video-chat';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  protected readonly title = signal('client');
  private signalRService = inject(VideoChatService);
  private authService = inject(AuthService);
  private dialog = inject(MatDialog);
  private ringtoneAudio: HTMLAudioElement | null = null;
  
  ngOnInit(): void {
    if (!this.authService.getAccessToken()) return;
    this.signalRService.startConnection();
    this.startOfferReceive();
  }
  
  stopRingtone() {
    if (this.ringtoneAudio) {
      this.ringtoneAudio.pause();
      this.ringtoneAudio.currentTime = 0;
      this.ringtoneAudio = null;
    }
  }
  
  startOfferReceive() {
    // Register callback to stop ringtone
    this.signalRService.onRingtoneStopNeeded = () => this.stopRingtone();
    
    this.signalRService.offerReceived.subscribe(async (data) => {
      if (data) {
        this.ringtoneAudio = new Audio('assets/phone_ring.mp3');
        this.ringtoneAudio.loop = true; // Loop the ringtone until answered
        this.ringtoneAudio.play();
        
        const dialogRef = this.dialog.open(VideoChat, { 
          width: '400px', 
          height: '600px', 
          disableClose: false 
        });
        
        // Also stop ringtone when dialog is closed (as a backup)
        dialogRef.afterClosed().subscribe(() => {
          this.stopRingtone();
        });
        
        this.signalRService.remoteUserId = data.senderId;
        this.signalRService.incomingCall = true;
      }
    });
  }
=======
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
@Component({
  selector: 'app-root',
   standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('client');
>>>>>>> a404c1fa6181643d463c0ba8479dff5a4944498e
}
