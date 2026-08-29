import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { ActivatedRoute, Router } from '@angular/router';
import { provideRouter } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { of } from 'rxjs';

import { PhotoDetailComponent } from './photo-detail.component';
import { PhotoService, Photo } from '../../services/photo.service';

describe('PhotoDetailComponent', () => {
  let component: PhotoDetailComponent;
  let fixture: ComponentFixture<PhotoDetailComponent>;
  let photoService: PhotoService;
  let router: Router;
  let snackBar: MatSnackBar;

  const mockPhoto: Photo = {
    id: '5',
    author: 'Detail Author',
    width: 800,
    height: 600,
    url: 'http://example.com/5',
    download_url: 'http://example.com/5/download'
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [PhotoDetailComponent],
      providers: [
        PhotoService,
        provideHttpClient(),
        provideHttpClientTesting(),
        MatSnackBar,
        provideRouter([{ path: 'favorites', redirectTo: '' }]),
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              paramMap: {
                get: () => '5'
              }
            }
          }
        }
      ]
    });

    fixture = TestBed.createComponent(PhotoDetailComponent);
    component = fixture.componentInstance;
    photoService = TestBed.inject(PhotoService);
    router = TestBed.inject(Router);
    snackBar = TestBed.inject(MatSnackBar);
  });

  it('should create and load photo details on init', fakeAsync(() => {
    spyOn(photoService, 'getPhotoById').and.returnValue(of(mockPhoto));

    fixture.detectChanges();
    tick();

    expect(component.photo()).toBeTruthy();
    expect(component.photo()?.author).toBe('Detail Author');
    expect(photoService.getPhotoById).toHaveBeenCalledWith('5');
  }));

  it('should remove photo from favorites and navigate back', () => {
    component.photo.set(mockPhoto);
    spyOn(photoService, 'removeFromFavorites');
    spyOn(snackBar, 'open');
    const navigateSpy = spyOn(router, 'navigate');

    component.removeFromFavorites();

    expect(photoService.removeFromFavorites).toHaveBeenCalledWith('5');
    expect(snackBar.open).toHaveBeenCalledWith('Removed from Favorites', 'Close', jasmine.any(Object));
    expect(navigateSpy).toHaveBeenCalledWith(['/favorites']);
  });
});
