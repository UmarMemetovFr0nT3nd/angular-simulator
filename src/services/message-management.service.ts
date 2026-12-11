import { Injectable } from '@angular/core';
import { IMessage } from '../interfaces/IMessage';
import { MessageTypes } from '../enums/Message-type';

@Injectable({
  providedIn: 'root'
})


export class MessageManagementService {
  

  private _messages: IMessage[] = [];
  private nextId = 1;

  get messages(): IMessage[] {
    return this._messages;
  }

  private addMessage(text: string, type: MessageTypes): void {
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

  showWarn(text: string): void {
    this.addMessage(text, MessageTypes.WARN)
  }

  showError(text: string): void {
    this.addMessage(text, MessageTypes.ERROR)
  } 

  showSuccess(text: string): void {
    this.addMessage(text, MessageTypes.SUCCESS)
  }

  showInfo(text: string): void {
    this.addMessage(text, MessageTypes.INFO)
  }
}
