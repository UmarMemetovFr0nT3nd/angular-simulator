import { Injectable } from '@angular/core';
import { IMessage } from '../interfaces/IMessage';
import { MessageTypes } from '../enums/Message-type';

@Injectable()


export class MessageManagementService {
  

  messages: IMessage[] = [];
  private nextId = 1;

  addMessage(text: string, type: MessageTypes): void {
    const newMessage: IMessage = {
      id: this.nextId++,
      text,
      type,
    };

    this.messages = [newMessage, ...this.messages];

    setTimeout(() => {
      this.closeMessage(newMessage.id);
    }, 5000);
  }


  closeMessage(id: number): void {
    this.messages = this.messages.filter(message => message.id !== id);
  }
}
