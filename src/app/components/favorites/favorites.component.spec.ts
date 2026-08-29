import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';

import { FavoritesComponent } from './favorites.component';
import { PhotoService, Photo } from '../../services/photo.service';

describe('FavoritesComponent', () => {
  let component: FavoritesComponent;
  let fixture: ComponentFixture<FavoritesComponent>;
  let photoService: PhotoService;
  let router: Router;

  const mockFavorites: Photo[] = [
    {
      id: '1',
      author: 'Saved Author',
      width: 100,
      height: 100,
      url: 'http://example.com/1',
      download_url: 'http://example.com/1/download'
    }
  ];

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [FavoritesComponent],
      providers: [
        PhotoService,
        provideHttpClient(),
        provideHttpClientTesting(),
        provideRouter([])
      ]
    });

    fixture = TestBed.createComponent(FavoritesComponent);
    component = fixture.componentInstance;
    photoService = TestBed.inject(PhotoService);
    router = TestBed.inject(Router);
  });

  it('should create and load favorites', () => {
    photoService.addToFavorites(mockFavorites[0]);

    fixture.detectChanges();

    expect(component.favorites().length).toBe(1);
    expect(component.favorites()[0].author).toBe('Saved Author');
  });

  it('should navigate to photo details on viewDetails call', () => {
    const navigateSpy = spyOn(router, 'navigate');
    component.viewDetails('1');
    expect(navigateSpy).toHaveBeenCalledWith(['/photos', '1']);
  });
});
