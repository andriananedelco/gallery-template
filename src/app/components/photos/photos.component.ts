import {Component, inject, OnInit, signal} from '@angular/core';
import {MatSnackBar} from '@angular/material/snack-bar';
import {MatProgressSpinnerModule} from '@angular/material/progress-spinner';
import {MatIconModule} from '@angular/material/icon';

import {Photo, PhotoService} from '../../services/photo.service';
import {IntersectionObserverDirective} from '../../directives/intersection-observer.directive';

@Component({
  selector: 'app-photos',
  imports: [IntersectionObserverDirective, MatProgressSpinnerModule, MatIconModule],
  templateUrl: './photos.component.html',
  styleUrl: './photos.component.scss'
})
export class PhotosComponent implements OnInit {
  readonly photoService = inject(PhotoService);
  private readonly snackBar = inject(MatSnackBar);

  readonly photos = signal<Photo[]>([]);
  readonly loading = signal(false);

  private currentPage = 1;

  public ngOnInit(): void {
    this.loadMorePhotos();
  }

  public onIntersect(): void {
    if (!this.loading()) {
      this.loadMorePhotos();
    }
  }

  public loadMorePhotos(): void {
    this.loading.set(true);

    this.photoService.getPhotos(this.currentPage).subscribe({
      next: (newPhotos) => {
        if (newPhotos.length > 0) {
          this.photos.update(current => [...current, ...newPhotos]);
          this.currentPage++;
        }
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
      }
    });
  }

  public addToFavorites(photo: Photo): void {
    if (this.photoService.isFavorite(photo.id)) {
      this.snackBar.open('This photo is already in your Favorites!', 'Close', {
        duration: 2000,
        horizontalPosition: 'center',
        verticalPosition: 'bottom'
      });
      return;
    }

    this.photoService.addToFavorites(photo);
    this.snackBar.open('Added to Favorites!', 'Close', {
      duration: 2000,
      horizontalPosition: 'center',
      verticalPosition: 'bottom'
    });
  }
}
