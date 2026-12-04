import { MessageTypes } from '../enums/Message-type';

export interface IMessage {
  id: number;
  type: MessageTypes;
  text: string;
}