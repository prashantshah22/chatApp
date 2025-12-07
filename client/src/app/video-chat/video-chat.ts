import { Component, ElementRef, inject, OnInit, ViewChild } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { VideoChatService } from '../services/video-chat';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-video-chat',
  imports: [MatIconModule],
  template: `
    <div class="relative h-full w-full bg-slate-900">
      <!-- Audio-only mode indicator -->
      @if(isAudioOnly) {
      <div class="absolute top-4 left-4 z-50 bg-yellow-600 text-white px-4 py-2 rounded-lg shadow-lg flex items-center gap-2">
        <mat-icon>mic</mat-icon>
        <span class="text-sm font-medium">Audio Only Mode</span>
      </div>
      }
      
      <!-- Local video - responsive sizing -->
      <video
        class="w-32 sm:w-40 md:w-48 lg:w-52 absolute right-2 sm:right-4 md:right-5 top-4 h-auto aspect-video object-cover border-red-500 border-2 rounded-lg shadow-xl z-40"
        [class.hidden]="isAudioOnly"
        #localVideo
        autoplay
        playsInline
        muted
      ></video>
      
      <!-- Remote video - full screen responsive -->
      <video
        class="w-full h-full object-cover bg-slate-800"
        #remoteVideo
        autoplay
        playsInline
      ></video>
      
      <!-- Control buttons - responsive layout -->
      <div class="absolute bottom-4 sm:bottom-6 md:bottom-10 left-0 right-0 z-50 flex flex-col sm:flex-row justify-center items-center gap-2 sm:gap-3 p-4">
        <!-- Mute Button -->
        <button
          class="bg-slate-700/80 hover:bg-slate-600 active:bg-slate-800 text-white p-4 rounded-full transition-colors backdrop-blur-sm"
          (click)="toggleMute()"
          [class.bg-red-500]="isMuted"
          [class.hover:bg-red-600]="isMuted"
        >
          <mat-icon>{{ isMuted ? 'mic_off' : 'mic' }}</mat-icon>
        </button>

        @if(signalRService.incomingCall){
        <button
          class="bg-green-500 flex items-center gap-2 hover:bg-green-600 active:bg-green-700 shadow-xl text-white font-bold py-3 px-6 rounded-full transition-colors min-w-[140px] justify-center disabled:opacity-50 disabled:cursor-not-allowed"
          (click)="acceptCall()"
          [disabled]="!isLocalStreamReady"
        >
          <mat-icon>call</mat-icon>
          @if(!isLocalStreamReady) { Loading... } @else { Accept }
        </button>
        <button
          class="bg-red-500 flex items-center gap-2 hover:bg-red-600 active:bg-red-700 shadow-xl text-white font-bold py-3 px-6 rounded-full transition-colors min-w-[140px] justify-center"
          (click)="declineCall()"
        >
          <mat-icon>call_end</mat-icon>
          Decline
        </button>
        } @if(!signalRService.incomingCall && !this.signalRService.isCallActive){
        <button
          class="bg-green-500 flex items-center gap-2 hover:bg-green-600 active:bg-green-700 shadow-xl text-white font-bold py-3 px-6 rounded-full transition-colors min-w-[140px] justify-center disabled:opacity-50 disabled:cursor-not-allowed"
          (click)="startCall()"
          [disabled]="!isLocalStreamReady"
        >
          <mat-icon>call</mat-icon>
          @if(!isLocalStreamReady) { Loading... } @else { Start Call }
        </button>
        } @if(!this.signalRService.incomingCall){
        <button
          class="bg-red-500 flex items-center gap-2 hover:bg-red-600 active:bg-red-700 shadow-xl text-white font-bold py-3 px-6 rounded-full transition-colors min-w-[140px] justify-center"
          (click)="endCall()"
        >
          <mat-icon>call_end</mat-icon>
          End Call
        </button>
        }
      </div>
      
      <!-- Audio-only placeholder for local video -->
      @if(isAudioOnly) {
      <div class="w-32 sm:w-40 md:w-48 lg:w-52 absolute right-2 sm:right-4 md:right-5 top-4 h-auto aspect-video bg-slate-700 border-red-500 border-2 rounded-lg shadow-xl z-40 flex items-center justify-center">
        <div class="text-center text-white">
          <mat-icon class="text-4xl mb-2">mic</mat-icon>
          <p class="text-xs">Audio Only</p>
        </div>
      </div>
      }
    </div>
  `,
  styles: ``,
})
export class VideoChat implements OnInit {
  @ViewChild('localVideo') localVideo!: ElementRef<HTMLVideoElement>;
  @ViewChild('remoteVideo') remoteVideo!: ElementRef<HTMLVideoElement>;

  private peerConnection!: RTCPeerConnection;
  signalRService = inject(VideoChatService);
  private dialogRef: MatDialogRef<VideoChat> = inject(MatDialogRef);
  public isVideoEnabled = true;
  public isAudioOnly = false;
  public isMuted = false;

  toggleMute() {
    this.isMuted = !this.isMuted;
    const localStream = this.localVideo.nativeElement.srcObject as MediaStream;
    if (localStream) {
      localStream.getAudioTracks().forEach((track) => {
        track.enabled = !this.isMuted;
      });
    }
  }
  ngOnInit(): void {
    this.setupPeerConnection();
    this.signalRService.startConnection();
    this.setupSignalListers();
    // Start local video after a small delay to ensure elements are ready
    setTimeout(() => {
      this.startLocalVideo();
    }, 100);
  }
  setupSignalListers() {
    this.signalRService.hubConnection.on('CallEnded', () => {
      this.handleRemoteCallEnded();
    });

    this.signalRService.answerReceived.subscribe(async (data) => {
      if (data) {
        console.log('Received answer, setting remote description');
        await this.peerConnection.setRemoteDescription(new RTCSessionDescription(data.answer));
      }
    });

    // Process buffered candidates first
    this.signalRService.iceCandidates.forEach(async (data) => {
      console.log('Processing buffered ICE candidate');
      await this.peerConnection.addIceCandidate(new RTCIceCandidate(data.candidate));
    });

    // Subscribe to new candidates
    this.signalRService.iceCandidateReceived.subscribe(async (data) => {
      if (data) {
        console.log('Received ICE candidate');
        await this.peerConnection.addIceCandidate(new RTCIceCandidate(data.candidate));
      }
    });
  }
  declineCall() {
    // Stop ringtone immediately
    if (this.signalRService.onRingtoneStopNeeded) {
      this.signalRService.onRingtoneStopNeeded();
    }
    
    this.signalRService.incomingCall = false;
    this.signalRService.isCallActive = false;
    this.signalRService.EndCall(this.signalRService.remoteUserId);
    this.dialogRef.close();
  }
  
  async acceptCall() {
    console.log('Accepting call');
    
    // Stop ringtone immediately when accepting
    if (this.signalRService.onRingtoneStopNeeded) {
      this.signalRService.onRingtoneStopNeeded();
    }
    
    this.signalRService.incomingCall = false;
    this.signalRService.isCallActive = true;
    let offer = await this.signalRService.offerReceived.getValue()?.offer;
    if (offer) {
      console.log('Setting remote description from offer');
      await this.peerConnection.setRemoteDescription(new RTCSessionDescription(offer));
      
      // Ensure local video is ready before creating answer
      if (!this.isLocalStreamReady) {
        console.log('Waiting for local stream to be ready...');
        try {
          await this.localStreamPromise;
        } catch (e) {
          console.error('Local stream failed to initialize', e);
        }
      }
      
      let answer = await this.peerConnection.createAnswer();
      await this.peerConnection.setLocalDescription(answer);
      console.log('Sending answer');
      this.signalRService.SendAnswer(this.signalRService.remoteUserId, answer);
    }
  }
  async startCall() {
    console.log('Starting call');
    
    // Ensure local video is ready before creating offer
    if (!this.isLocalStreamReady) {
      console.log('Waiting for local stream to be ready...');
      try {
        await this.localStreamPromise;
      } catch (e) {
        console.error('Local stream failed to initialize', e);
      }
    }
    
    this.signalRService.isCallActive = true;
    let offer = await this.peerConnection.createOffer();
    await this.peerConnection.setLocalDescription(offer);
    console.log('Sending offer');
    this.signalRService.SendOffer(this.signalRService.remoteUserId, offer);
  }
  setupPeerConnection() {
    this.peerConnection = new RTCPeerConnection({
      iceServers: [
        { urls: 'stun:stun.l.google.com:19302' },
        {
          urls: 'stun:stun.services.mozilla.com',
        },
      ],
    });

    this.peerConnection.onicecandidate = (event) => {
      if (event.candidate) {
        console.log('Sending ICE candidate');
        this.signalRService.SendIceCandidate(this.signalRService.remoteUserId, event.candidate);
      }
    };
    
    this.peerConnection.ontrack = (event) => {
      console.log('Received remote track:', event.track.kind);
      if (this.remoteVideo && this.remoteVideo.nativeElement) {
        this.remoteVideo.nativeElement.srcObject = event.streams[0];
        console.log('Remote video stream set');
      }
    };
    
    this.peerConnection.onconnectionstatechange = () => {
      console.log('Peer connection state:', this.peerConnection.connectionState);
    };
    
    this.peerConnection.oniceconnectionstatechange = () => {
      console.log('ICE connection state:', this.peerConnection.iceConnectionState);
    };
  }
  private localStreamPromise!: Promise<void>;
  public isLocalStreamReady = false;

  async startLocalVideo() {
    this.localStreamPromise = this.initializeLocalVideo();
    await this.localStreamPromise;
  }

  async initializeLocalVideo() {
    try {
      console.log('Requesting media devices access');
      // Try to get both video and audio
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          width: { ideal: 1280 },
          height: { ideal: 720 },
        },
        audio: true,
      });
      
      if (this.localVideo && this.localVideo.nativeElement) {
        this.localVideo.nativeElement.srcObject = stream;
        console.log('Local video stream set');
      }
      
      stream.getTracks().forEach((track) => {
        console.log('Adding track to peer connection:', track.kind, track.enabled);
        this.peerConnection.addTrack(track, stream);
      });
      
      this.isVideoEnabled = true;
      this.isAudioOnly = false;
      this.isLocalStreamReady = true;
      console.log('Local video setup completed successfully');
    } catch (error: any) {
      console.warn('Camera access denied or unavailable, falling back to audio-only', error);
      try {
        // Fallback to audio-only mode
        const audioStream = await navigator.mediaDevices.getUserMedia({
          video: false,
          audio: true,
        });
        
        if (this.localVideo && this.localVideo.nativeElement) {
          this.localVideo.nativeElement.srcObject = audioStream;
        }
        
        audioStream.getTracks().forEach((track) => {
          console.log('Adding audio track to peer connection:', track.kind);
          this.peerConnection.addTrack(track, audioStream);
        });
        
        this.isVideoEnabled = false;
        this.isAudioOnly = true;
        this.isLocalStreamReady = true;
        console.log('Audio-only mode activated');
      } catch (audioError) {
        console.error('Failed to access microphone', audioError);
        alert('Unable to access camera or microphone. Please check your permissions.');
        this.isLocalStreamReady = true; // Mark ready even on failure so flow can continue (albeit broken)
      }
    }
  }
  async endCall() {
    // Clean up local stream first
    const localStream = this.localVideo.nativeElement.srcObject as MediaStream;
    if (localStream) {
      localStream.getTracks().forEach((track) => track.stop());
      this.localVideo.nativeElement.srcObject = null;
    }

    // Clean up remote stream
    const remoteStream = this.remoteVideo.nativeElement.srcObject as MediaStream;
    if (remoteStream) {
      remoteStream.getTracks().forEach((track) => track.stop());
      this.remoteVideo.nativeElement.srcObject = null;
    }

    // Close peer connection and notify remote user
    if (this.peerConnection) {
      this.peerConnection.close();
    }
    
    // Send end call signal before closing dialog
    if (this.signalRService.remoteUserId) {
      this.signalRService.EndCall(this.signalRService.remoteUserId);
    }

    // Reset service state
    this.signalRService.isCallActive = false;
    this.signalRService.incomingCall = false;
    this.signalRService.remoteUserId = '';
    
    // Close the dialog
    this.dialogRef.close();
  }

  handleRemoteCallEnded() {
    // Clean up local stream
    const localStream = this.localVideo.nativeElement.srcObject as MediaStream;
    if (localStream) {
      localStream.getTracks().forEach((track) => track.stop());
      this.localVideo.nativeElement.srcObject = null;
    }

    // Clean up remote stream
    const remoteStream = this.remoteVideo.nativeElement.srcObject as MediaStream;
    if (remoteStream) {
      remoteStream.getTracks().forEach((track) => track.stop());
      this.remoteVideo.nativeElement.srcObject = null;
    }

    // Close peer connection
    if (this.peerConnection) {
      this.peerConnection.close();
    }

    // Reset service state
    this.signalRService.isCallActive = false;
    this.signalRService.incomingCall = false;
    this.signalRService.remoteUserId = '';
    
    // Close the dialog
    this.dialogRef.close();
  }
}
