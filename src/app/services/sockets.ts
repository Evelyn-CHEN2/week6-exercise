import { Injectable, signal } from '@angular/core';
import { Observable } from 'rxjs';
import { io, Socket } from 'socket.io-client';



@Injectable({
  providedIn: 'root'
})
export class Sockets {
  private socket: Socket;
  private apiserver = 'http://localhost:3000';
  
  messages = signal<string[]>([]);

  constructor() {
    this.socket = io(this.apiserver);
  }

  sendMessage(message: string) {
    this.socket.emit('message', message);
  }

  receiveMessages(): Observable<string> {
    return new Observable<string>((observer) => {
      this.socket.on('message', (message: string) => {
        observer.next(message);
      });
    });
  }
}
