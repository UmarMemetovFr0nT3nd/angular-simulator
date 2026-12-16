import { Component, inject } from '@angular/core';
import './training'
import { Colors } from '../enums/Color';
import './collection';
import { LocalStorageService } from '../services/local-storage';
import { FooterComponent } from '../footer/footer.component'
import { HeaderComponent } from '../header/header.component';
import { RouterOutlet } from '@angular/router';
import { MessageComponent } from '../message/message.component'

@Component({
  selector: 'app-root',
  imports: [FooterComponent, HeaderComponent, RouterOutlet, MessageComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  providers: [],
})
export class AppComponent {
  private readonly localStorageService: LocalStorageService = inject(LocalStorageService);

  isLoading: boolean = true;
 
  constructor() {
    // console.log(this.checkColor(Colors.RED));
    this.showLastEntry();
    this.showQuanityOfEntries();
    this.onInit();
  }


  onInit(): void {
    setTimeout(() => {
      this.isLoading = false;
    }, 2000);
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
}
