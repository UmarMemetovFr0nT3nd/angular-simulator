import { Component, inject } from '@angular/core';
import { MessageManagementService } from '../services/message-management.service';

@Component({
  selector: 'app-not-found-page',
  imports: [],
  templateUrl: './not-found-page.component.html',
  styleUrl: './not-found-page.component.scss',
})
export class NotFoundPageComponent {
  messageService: MessageManagementService = inject(MessageManagementService);
}
