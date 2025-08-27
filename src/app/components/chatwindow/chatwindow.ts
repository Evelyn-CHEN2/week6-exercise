import { Component, signal, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Sockets }  from '../../services/sockets';

@Component({
  selector: 'chat-window',
  imports: [FormsModule],
  templateUrl: './chatwindow.html',
  styleUrl: './chatwindow.css'
})
export class Chatwindow implements OnInit {
  protected readonly title = signal('chat');
  private socketService = inject(Sockets);
  messageout = signal('');
  messagesin = signal<string[]>([]);
  
  ngOnInit(): void {
    this.socketService.receiveMessages().subscribe(
      (message: string) => {
        this.messagesin.update(messages => [...messages, message])
    })
  }

  send() {
    this.socketService.sendMessage(this.messageout());
    this.messageout.set('');
  }
}
