import { Component, OnDestroy, OnInit, Renderer2, inject } from '@angular/core';
import { AsyncPipe, DOCUMENT } from '@angular/common';
import { Observable, Subscription } from 'rxjs';
import { LoaderService } from '../services/loader.service';

@Component({
  selector: 'app-loader',
  imports: [AsyncPipe],
  templateUrl: './loader.component.html',
  styleUrl: './loader.component.scss',
})
export class LoaderComponent implements OnInit, OnDestroy {
  private readonly loaderService: LoaderService = inject(LoaderService);
  private readonly renderer: Renderer2 = inject(Renderer2);
  private readonly document = inject(DOCUMENT);

  readonly isLoading$: Observable<boolean> = this.loaderService.getIsLoading$();
  private subscription?: Subscription;

  ngOnInit(): void {
    this.subscription = this.isLoading$.subscribe((isLoading) => {
      if (isLoading) {
        this.renderer.setStyle(this.document.body, 'overflow', 'hidden');
      } else {
        this.renderer.removeStyle(this.document.body, 'overflow');
      }
    });
  }

  ngOnDestroy(): void {
    this.subscription?.unsubscribe();
    this.renderer.removeStyle(this.document.body, 'overflow');
  }
}
