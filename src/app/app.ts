import { Component, signal, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Sockets }  from './services/sockets';

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  protected readonly title = signal('chat');
  private socketService = inject(Sockets);
  messageout = signal('');
  messagesin = signal<string[]>([]);
  
ngOnInit(): void {
  this.socketService.receiveMessages().subscribe(
    (message: string) => {
      this.messagesin.update(messageins => [...messageins, message])
  })
}

send() {
  this.socketService.sendMessage(this.messageout());
  this.messageout.set('');
}

}
