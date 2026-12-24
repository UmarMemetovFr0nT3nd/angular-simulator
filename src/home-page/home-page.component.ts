import { Component, inject } from '@angular/core';
import { IPhoto } from '../interfaces/IPhoto';
import { IOffer } from '../interfaces/IOffer'
import { FormsModule } from '@angular/forms';
import { IDestination } from '../interfaces/IDestination';
import { IJourney } from '../interfaces/IJourney';
import { MessageManagementService } from '../services/message-management.service';

@Component({
  selector: 'app-home-page',
  imports: [FormsModule],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.scss',
  providers: [],
})
export class HomePageComponent {
  readonly messageService: MessageManagementService = inject(MessageManagementService);

  companySloganPart1: string = 'насладись прогулкой в горах';
  companySloganPart2: string = 'с командой единомышленников';
  locationInput: string = '';
  dateInputForm: string = '';
  participantsInput: string = '';
  liveInput: string = '';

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

  photos: IPhoto[] = [
    {
      id: 1,
      name: 'hot-air-balloon',
      image: '/images/photo-report-images/hot-air-balloon.jpg'
    },
    {
      id: 2,
      name: 'map',
      image: '/images/photo-report-images/map.jpg'
    },
    {
      id: 3,
      name: 'burj-al-arab',
      image: '/images/photo-report-images/burj-al-arab.jpg'
    },
    {
      id: 4,
      name: 'lagoona',
      image: '/images/photo-report-images/lagoona.jpg'
    },
    {
      id: 5,
      name: 'big-canyon',
      image: '/images/photo-report-images/big-canyon.jpg'
    },
    {
      id: 6,
      name: 'old-map',
      image: '/images/photo-report-images/old-map.jpg'
    },
  ];
}
