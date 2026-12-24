import { Injectable } from '@angular/core';
import { IMessage } from '../interfaces/IMessage';
import { MessageTypes } from '../enums/Message-type';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})


export class MessageManagementService {
  

  private readonly messagesSubject: BehaviorSubject<IMessage[]> = new BehaviorSubject<IMessage[]>([]);
  private nextId = 1;

  
  private addMessage(text: string, type: MessageTypes): void {
    const newMessage: IMessage = {
      id: this.nextId++,
      text,
      type,
    };
    
    this.messagesSubject.next([newMessage, ...this.messagesSubject.value]);
    
    setTimeout(() => {
      this.closeMessage(newMessage.id);
    }, 5000);
  }
  
  getMessages$(): Observable<IMessage[]> {
    return this.messagesSubject.asObservable();
  }
  
  closeMessage(id: number): void {
    const updated = this.messagesSubject.value.filter((message) => message.id !== id);
    this.messagesSubject.next(updated);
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
