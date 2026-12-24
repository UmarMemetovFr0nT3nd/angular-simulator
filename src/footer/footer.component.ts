import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MessageManagementService } from '../services/message-management.service';

@Component({
  selector: 'app-footer',
  imports: [FormsModule],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
})
export class FooterComponent {
  readonly messageService: MessageManagementService = inject(MessageManagementService);
  companyName: string = 'РумТибет';
  emailInput: string = '';
}
