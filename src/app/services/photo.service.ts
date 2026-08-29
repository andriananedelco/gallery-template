import {Injectable, inject, signal} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable, of} from 'rxjs';
import {delay, catchError} from 'rxjs/operators';

export interface Photo {
  id: string;
  author: string;
  width: number;
  height: number;
  url: string;
  download_url: string;
}

@Injectable({
  providedIn: 'root'
})
export class PhotoService {
  private readonly FAVORITES_KEY = 'photolib_favorites';
  private readonly http = inject(HttpClient);

  private readonly favoritesSignal = signal<Photo[]>([]);

  constructor() {
    this.loadFavoritesFromStorage();
  }

  /** Read-only favorites list for templates. */
  public favorites() {
    return this.favoritesSignal();
  }

  /** Fetches photos from Picsum with a 200–300ms delay. */
  public getPhotos(page: number, limit = 12): Observable<Photo[]> {
    const url = `https://picsum.photos/v2/list?page=${page}&limit=${limit}`;
    const randomDelay = Math.floor(Math.random() * 101) + 200;

    return this.http.get<Photo[]>(url).pipe(
      delay(randomDelay),
      catchError(error => {
        console.error('Failed to fetch photos:', error);
        return of([]);
      })
    );
  }

  /** Returns cached favorite or fetches from the API. */
  public getPhotoById(id: string): Observable<Photo | null> {
    const favoritePhoto = this.favoritesSignal().find(p => p.id === id);
    if (favoritePhoto) {
      return of(favoritePhoto);
    }

    const url = `https://picsum.photos/id/${id}/info`;
    const randomDelay = Math.floor(Math.random() * 101) + 200;

    return this.http.get<Photo>(url).pipe(
      delay(randomDelay),
      catchError(error => {
        console.error(`Failed to fetch photo details for id ${id}:`, error);
        return of(null);
      })
    );
  }

  public getFavorites(): Photo[] {
    return [...this.favoritesSignal()];
  }

  public addToFavorites(photo: Photo): void {
    if (!this.isFavorite(photo.id)) {
      this.favoritesSignal.update(list => [...list, photo]);
      this.saveFavoritesToStorage();
    }
  }

  public removeFromFavorites(id: string): void {
    this.favoritesSignal.update(list => list.filter(p => p.id !== id));
    this.saveFavoritesToStorage();
  }

  public isFavorite(id: string): boolean {
    return this.favoritesSignal().some(p => p.id === id);
  }

  private loadFavoritesFromStorage(): void {
    try {
      const stored = localStorage.getItem(this.FAVORITES_KEY);
      if (stored) {
        this.favoritesSignal.set(JSON.parse(stored));
      }
    } catch (e) {
      console.error('Error reading favorites from localStorage', e);
      this.favoritesSignal.set([]);
    }
  }

  private saveFavoritesToStorage(): void {
    try {
      localStorage.setItem(this.FAVORITES_KEY, JSON.stringify(this.favoritesSignal()));
    } catch (e) {
      console.error('Error saving favorites to localStorage', e);
    }
  }
}
