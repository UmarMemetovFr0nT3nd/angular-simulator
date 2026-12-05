import { Component, inject } from '@angular/core';
import './training'
import { Colors } from '../enums/Color';
import './collection';
import { IOffer } from '../interfaces/IOffer'
import { FormsModule } from '@angular/forms';
import { IDestination } from '../interfaces/IDestination';
import { IJourney } from '../interfaces/IJourney';
import { MessageManagementService } from '../services/message-management.service';
import { NgTemplateOutlet } from '@angular/common';
import { MessageTypes } from '../enums/Message-type';
import { IMessage } from '../interfaces/IMessage';
import { LocalStorageService } from '../services/local-storage';

@Component({
  selector: 'app-root',
  imports: [FormsModule, NgTemplateOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  providers: [MessageManagementService],
})
export class AppComponent {
  readonly MessageTypes = MessageTypes;
  messageService: MessageManagementService = inject(MessageManagementService);
  get messages(): IMessage[] {
    return this.messageService.messages;
  }

  private readonly localStorageService: LocalStorageService = inject(LocalStorageService);

  companyName: string = 'РумТибет';
  companySloganPart1: string = 'насладись прогулкой в горах';
  companySloganPart2: string = 'с командой единомышленников';
  locationInput: string = '';
  dateInputForm: string = '';
  participantsInput: string = '';
  isBlockVisible: boolean = false;
  clickCount: number = 0;
  liveInput: string = '';
  isLoading: boolean = true;

  offers: IOffer[] = [
    {
      id: 1,
      title: 'Опытный гид',
      description: 'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации.',
      icon: '/images/offers-images/people.svg',
    },
    {
      id: 2,
      title: 'Безопасный поход',
      description: 'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации.',
      icon: '/images/offers-images/price-tag.svg',
    },
    {
      id: 3,
      title: 'Лояльные цены',
      description: 'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации.',
      icon: '/images/offers-images/shield.svg',
    },
  ]

  destinations: IDestination[] = [
    {
      id: 1,
      name: 'Озеро возле гор',
      type: 'романтическое приключение',
      background: '/images/destinations-images/lake.png',
      rating: '4.9',
      price: '480 $'
    },
    {
      id: 2,
      name: 'Ночь в горах',
      type: 'в компании друзей',
      background: '/images/destinations-images/night-mountains.png',
      rating: '4.5',
      price: '500 $'
    },
    {
      id: 3,
      name: 'Растяжка в горах',
      type: 'для тех, кто забоится о себе',
      background: '/images/destinations-images/сarpathians.png',
      rating: '5.0' ,
      price: '230 $'
    },
  ]

  journeys: IJourney[] = [
    {
      id: 1,
      image: '/images/journeys-images/italy.jpg',
      title: 'Красивая Италя, какая она в реальности?',
      description: 'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации.',
      date: '01/04/2023'
    },
    {
      id: 2,
      image: '/images/journeys-images/fly.jpg',
      title: 'Долой сомнения! Весь мир открыт для вас!',
      description: 'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации ... независимые способы реализации соответствующих...',
      date: '01/04/2023'
    },
    {
      id: 3,
      image: '/images/journeys-images/street.jpg',
      title: 'Как подготовиться к путешествию в одиночку? ',
      description: 'Для современного мира базовый вектор развития предполагает.',
      date: '01/04/2023'
    },
    {
      id: 4,
      image: '/images/journeys-images/taj-mahal.jpg',
      title: 'Индия ... летим?',
      description: 'Для современного мира базовый.',
      date: '01/04/2023'
    },
  ]

  nowDate: string = new Date().toLocaleString('ru-RU').replace(',', '');


  constructor() {
    // console.log(this.checkColor(Colors.RED));
    this.showLastEntry();
    this.showQuanityOfEntries();
    setInterval(() => {
      this.nowDate = new Date().toLocaleString('ru-RU').replace(',', '');
    }, 1000)
    this.onInit();
  }



  private checkColor(color: Colors): boolean {
    if (color === Colors.RED || color === Colors.GREEN || color === Colors.BLUE) {
      return true;
    }
    return false;
  }


  private showLastEntry(): void {
    const lastEntry = new Date().toDateString();
    this.localStorageService.setItem('lastEntry', lastEntry);
 }

  private showQuanityOfEntries(): void {
    let currentCount = Number(this.localStorageService.getItem('qunityEntries')) || 0;

    currentCount++;

    this.localStorageService.setItem('qunityEntries', String(currentCount));
 }

  toggleBlock(): void {
    this.isBlockVisible = !this.isBlockVisible;
 }

  increment(): void {
    this.clickCount++;
  }

  decrement(): void {
    if (this.clickCount > 0) {
      this.clickCount--;
    }
  }

  onInit(): void {
    setTimeout(() => {
      this.isLoading = false;
    }, 2000);
  }
}
