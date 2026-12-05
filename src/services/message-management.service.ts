import { Injectable } from '@angular/core';
import { IMessage } from '../interfaces/IMessage';
import { MessageTypes } from '../enums/Message-type';

@Injectable()


export class MessageManagementService {
  

  private _messages: IMessage[] = [];
  private nextId = 1;

  get messages(): IMessage[] {
    return this._messages;
  }

  addMessage(text: string, type: MessageTypes): void {
    const newMessage: IMessage = {
      id: this.nextId++,
      text,
      type,
    };

    this._messages = [newMessage, ...this._messages];

    setTimeout(() => {
      this.closeMessage(newMessage.id);
    }, 5000);
  }


  closeMessage(id: number): void {
    this._messages = this._messages.filter(message => message.id !== id);
  }
}
