import { Injectable } from '@angular/core';
import { inject } from '@angular/core';
import { HubConnection, HubConnectionBuilder } from '@microsoft/signalr';

import { BehaviorSubject, Subject } from 'rxjs';
import { AuthService } from './auth-service';

@Injectable({
  providedIn: 'root',
})
export class VideoChatService {
  private hubURL = 'http://localhost:5000/hubs/video';
  public hubConnection!: HubConnection;
  public incomingCall = false;
  public isCallActive = false;
  private isConnected = false;
  public remoteUserId = '';
  public peerConnection!: RTCPeerConnection;
  private authService = inject(AuthService);
  public onRingtoneStopNeeded?: () => void; // Callback to stop ringtone
  
  public offerReceived = new BehaviorSubject<{
    senderId: string;
    offer: RTCSessionDescriptionInit;
  } | null>(null);

  public answerReceived = new BehaviorSubject<{
    senderId: string;
    answer: RTCSessionDescriptionInit;
  } | null>(null);

  public iceCandidates: { senderId: string; candidate: RTCIceCandidate }[] = [];
  public iceCandidateReceived = new Subject<{
    senderId: string;
    candidate: RTCIceCandidate;
  }>();

  async startConnection() {
    if (this.isConnected && this.hubConnection) return;
    this.hubConnection = new HubConnectionBuilder()
      .withUrl(this.hubURL, {
        accessTokenFactory: () => this.authService.getAccessToken()!,
      })
      .withAutomaticReconnect()
      .build();
    
    try {
      await this.hubConnection.start();
      this.isConnected = true;
      console.log('SignalR Video Hub Connected');
    } catch (err) {
      console.error('SignalR Connection Error', err);
      this.isConnected = false;
    }
    
    this.hubConnection.on('ReceiveOffer', (senderId, offer) => {
      this.incomingCall = true;
      this.isCallActive = false;
      this.offerReceived.next({ senderId, offer: JSON.parse(offer) });
    });
    this.hubConnection.on('ReceiveAnswer', (senderId, answer) => {
      this.incomingCall = false;
      this.isCallActive = true;
      this.answerReceived.next({ senderId, answer: JSON.parse(answer) });
    });
    this.hubConnection.on('ReceiveIceCandidate', (senderId, candidate) => {
      const iceCandidate = JSON.parse(candidate);
      this.iceCandidates.push({ senderId, candidate: iceCandidate });
      this.iceCandidateReceived.next({ senderId, candidate: iceCandidate });
    });
  }
  SendOffer(receiverId: string, offer: RTCSessionDescriptionInit) {
    this.hubConnection.invoke('SendOffer', receiverId, JSON.stringify(offer));
  }
  SendAnswer(receiverId: string, answer: RTCSessionDescriptionInit) {
    this.hubConnection.invoke('SendAnswer', receiverId, JSON.stringify(answer));
  }
  SendIceCandidate(receiverId: string, candidate: RTCIceCandidate) {
    this.hubConnection.invoke('SendIceCandidate', receiverId, JSON.stringify(candidate));
  }
  EndCall(receiverId: string) {
    this.hubConnection.invoke('EndCall', receiverId);
    this.cleanup();
  }

  cleanup() {
    this.incomingCall = false;
    this.isCallActive = false;
    this.remoteUserId = '';
    this.iceCandidates = []; // Clear buffer
    this.offerReceived.next(null);
    this.answerReceived.next(null);
    // No need to next(null) for Subject
  }

  isConnectionActive(): boolean {
    return this.isConnected && this.hubConnection?.state === 'Connected';
  }
}
