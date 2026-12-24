import { Component, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { IUser } from '../interfaces/IUser';
import { AsyncPipe } from '@angular/common';
import { UsersService } from '../services/users.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-users-page',
  imports: [AsyncPipe],
  templateUrl: './users-page.component.html',
  styleUrl: './users-page.component.scss',
})
export class UsersPageComponent {
  private readonly usersService: UsersService = inject(UsersService);
  readonly users$: Observable<IUser[]> = this.usersService.getUsers();

  constructor() {
    this.usersService.loadUsers()
      .pipe(takeUntilDestroyed())
      .subscribe();
  }
}
