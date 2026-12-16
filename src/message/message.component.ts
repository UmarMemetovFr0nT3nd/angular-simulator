import { Component, inject } from '@angular/core';
import { MessageTypes } from '../enums/Message-type';
import { IMessage } from '../interfaces/IMessage';
import { MessageManagementService } from '../services/message-management.service';
import { NgTemplateOutlet } from '@angular/common';

@Component({
  selector: 'app-message',
  imports: [NgTemplateOutlet],
  templateUrl: './message.component.html',
  styleUrl: './message.component.scss',
  providers: [],
})
export class MessageComponent {
  messageService: MessageManagementService = inject(MessageManagementService);

  get messages(): IMessage[] {
    return this.messageService.messages;
  }

    readonly MessageTypes = MessageTypes;
}
