import {Component, inject, OnInit, signal} from '@angular/core';
import {ActivatedRoute, Router, RouterLink} from '@angular/router';
import {MatSnackBar} from '@angular/material/snack-bar';
import {MatProgressSpinnerModule} from '@angular/material/progress-spinner';
import {MatButtonModule} from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';

import {Photo, PhotoService} from '../../services/photo.service';

@Component({
  selector: 'app-photo-detail',
  imports: [RouterLink, MatProgressSpinnerModule, MatButtonModule, MatIconModule],
  templateUrl: './photo-detail.component.html',
  styleUrl: './photo-detail.component.scss'
})
export class PhotoDetailComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly photoService = inject(PhotoService);
  private readonly snackBar = inject(MatSnackBar);

  readonly photo = signal<Photo | null>(null);
  readonly loading = signal(false);

  public ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) {
      this.router.navigate(['/favorites']);
      return;
    }

    this.loading.set(true);
    this.photoService.getPhotoById(id).subscribe({
      next: (photo) => {
        this.photo.set(photo);
        this.loading.set(false);
        if (!photo) {
          this.snackBar.open('Photo not found.', 'Close', {duration: 3000});
          this.router.navigate(['/favorites']);
        }
      },
      error: () => {
        this.loading.set(false);
        this.snackBar.open('Failed to load photo details.', 'Close', {duration: 3000});
        this.router.navigate(['/favorites']);
      }
    });
  }

  public removeFromFavorites(): void {
    const current = this.photo();
    if (!current) {
      return;
    }

    this.photoService.removeFromFavorites(current.id);
    this.snackBar.open('Removed from Favorites', 'Close', {
      duration: 2000,
      horizontalPosition: 'center',
      verticalPosition: 'bottom'
    });
    this.router.navigate(['/favorites']);
  }
}
