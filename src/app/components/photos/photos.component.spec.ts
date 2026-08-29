import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { MatSnackBar } from '@angular/material/snack-bar';
import { of } from 'rxjs';

import { PhotosComponent } from './photos.component';
import { PhotoService, Photo } from '../../services/photo.service';

describe('PhotosComponent', () => {
  let component: PhotosComponent;
  let fixture: ComponentFixture<PhotosComponent>;
  let photoService: PhotoService;
  let snackBar: MatSnackBar;

  const mockPhotos: Photo[] = [
    {
      id: '1',
      author: 'Author One',
      width: 100,
      height: 100,
      url: 'http://example.com/1',
      download_url: 'http://example.com/1/download'
    },
    {
      id: '2',
      author: 'Author Two',
      width: 100,
      height: 100,
      url: 'http://example.com/2',
      download_url: 'http://example.com/2/download'
    }
  ];

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [PhotosComponent],
      providers: [
        PhotoService,
        provideHttpClient(),
        provideHttpClientTesting(),
        MatSnackBar
      ]
    });

    fixture = TestBed.createComponent(PhotosComponent);
    component = fixture.componentInstance;
    photoService = TestBed.inject(PhotoService);
    snackBar = TestBed.inject(MatSnackBar);
  });

  it('should create and load initial photos', fakeAsync(() => {
    spyOn(photoService, 'getPhotos').and.returnValue(of(mockPhotos));

    fixture.detectChanges();
    tick();

    expect(component.photos().length).toBe(2);
    expect(component.photos()[0].author).toBe('Author One');
    expect(photoService.getPhotos).toHaveBeenCalledWith(1);
  }));

  it('should call loadMorePhotos on bottom intersection', fakeAsync(() => {
    spyOn(photoService, 'getPhotos').and.returnValue(of(mockPhotos));

    fixture.detectChanges();
    tick();

    expect(component.photos().length).toBe(2);

    component.onIntersect();
    tick();

    expect(photoService.getPhotos).toHaveBeenCalledWith(1);
    expect(photoService.getPhotos).toHaveBeenCalledWith(2);
  }));

  it('should add photo to favorites on click', () => {
    spyOn(photoService, 'addToFavorites');
    spyOn(photoService, 'isFavorite').and.returnValue(false);
    spyOn(snackBar, 'open');

    component.addToFavorites(mockPhotos[0]);

    expect(photoService.addToFavorites).toHaveBeenCalledWith(mockPhotos[0]);
    expect(snackBar.open).toHaveBeenCalledWith('Added to Favorites!', 'Close', jasmine.any(Object));
  });
});
