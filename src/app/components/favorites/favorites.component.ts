import {Component, computed, inject} from '@angular/core';
import {Router} from '@angular/router';

import {PhotoService} from '../../services/photo.service';

@Component({
  selector: 'app-favorites',
  templateUrl: './favorites.component.html',
  imports: [],
  styleUrl: './favorites.component.scss'

})
export class FavoritesComponent {
  private readonly photoService = inject(PhotoService);
  private readonly router = inject(Router);

  public readonly favorites = computed(() => this.photoService.favorites());

  public viewDetails(photoId: string): void {
    this.router.navigate(['/photos', photoId]);
  }
}
