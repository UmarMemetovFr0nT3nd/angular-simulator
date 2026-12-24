import { Component, inject } from '@angular/core';
import { MessageManagementService } from '../services/message-management.service';
import { ILink } from '../interfaces/ILink';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent {
  readonly messageService: MessageManagementService = inject(MessageManagementService);
  isBlockVisible: boolean = false;
  clickCount: number = 0;
  nowDate: string = new Date().toLocaleString('ru-RU').replace(',', '');

  links: ILink[] = [
    {
      id: 1,
      text: 'Главная',
      link: ''
    },
    {
      id: 2,
      text: 'Про гида',
    },
    {
      id: 3,
      text: 'Программа тура',
    },
    {
      id: 4,
      text: 'Пользователи',
      link: 'users'
    },
    {
      id: 5,
      text: 'Блог',
    },
    {
      id: 6,
      text: 'Контакты',
    },
  ]

  constructor() {
    setInterval(() => {
      this.nowDate = new Date().toLocaleString('ru-RU').replace(',', '');
    }, 1000)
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
}
