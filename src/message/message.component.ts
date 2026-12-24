import { Component, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { IMessage } from '../interfaces/IMessage';
import { MessageManagementService } from '../services/message-management.service';
import { AsyncPipe, NgTemplateOutlet } from '@angular/common';

@Component({
  selector: 'app-message',
  imports: [NgTemplateOutlet, AsyncPipe],
  templateUrl: './message.component.html',
  styleUrl: './message.component.scss',
  providers: [],
})
export class MessageComponent {
  readonly messageService: MessageManagementService = inject(MessageManagementService);
  readonly messages$: Observable<IMessage[]> = this.messageService.getMessages$();
}

