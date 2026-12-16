import { Component, inject } from '@angular/core';
import { MessageManagementService } from '../services/message-management.service';

@Component({
  selector: 'app-users-page',
  imports: [],
  templateUrl: './users-page.component.html',
  styleUrl: './users-page.component.scss',
})
export class UsersPageComponent {
  messageService: MessageManagementService = inject(MessageManagementService);
}
