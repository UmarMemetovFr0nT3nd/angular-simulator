import { inject, Injectable } from '@angular/core';
import { UsersApiService } from './users-api.service';
import { BehaviorSubject, Observable, catchError, finalize, of, tap, defer } from 'rxjs';
import { IUser } from '../interfaces/IUser';
import { LoaderService } from './loader.service';
import { MessageManagementService } from './message-management.service';


@Injectable({
  providedIn: 'root',
})

export class UsersService {
  private readonly loaderService = inject(LoaderService);
  private readonly messageService = inject(MessageManagementService);
  private usersApi: UsersApiService = inject(UsersApiService);

  private readonly usersSubject: BehaviorSubject<IUser[]> = new BehaviorSubject<IUser[]>([]);
  
  setUsers(users: IUser[]): void {
    this.usersSubject.next(users)
  }

  getUsers(): Observable<IUser[]> {
    return this.usersSubject.asObservable();
  }

  loadUsers(): Observable<IUser[]> {
    return defer(() => {
      this.loaderService.showLoader();
      return this.usersApi.getUsers();
    }).pipe(
      catchError((error) => {
        console.error('Ошибка загрузки пользователей:', error);
        this.messageService.showError('Не удалось загрузить список пользователей');
        return of([]);
      }),
      tap((users) => this.setUsers(users)),
      finalize(() => this.loaderService.hideLoader())
    );
  }
}
