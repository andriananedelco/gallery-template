import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { Photo, PhotoService } from './photo.service';

describe('PhotoService', () => {
  let service: PhotoService;
  let httpMock: HttpTestingController;

  const mockPhoto: Photo = {
    id: '12',
    author: 'John Doe',
    width: 300,
    height: 200,
    url: 'https://picsum.photos/id/12',
    download_url: 'https://picsum.photos/id/12/300/200'
  };

  beforeEach(() => {
    // Clear localStorage before each test
    localStorage.clear();

    TestBed.configureTestingModule({
      providers: [
        PhotoService,
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });

    service = TestBed.inject(PhotoService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  // Test favorites persistence and functions
  describe('Favorites Management', () => {
    it('should add a photo to favorites', () => {
      expect(service.isFavorite(mockPhoto.id)).toBeFalse();
      service.addToFavorites(mockPhoto);
      expect(service.isFavorite(mockPhoto.id)).toBeTrue();
      expect(service.getFavorites().length).toBe(1);
      expect(service.getFavorites()[0].id).toBe(mockPhoto.id);
    });

    it('should remove a photo from favorites', () => {
      service.addToFavorites(mockPhoto);
      expect(service.isFavorite(mockPhoto.id)).toBeTrue();
      service.removeFromFavorites(mockPhoto.id);
      expect(service.isFavorite(mockPhoto.id)).toBeFalse();
      expect(service.getFavorites().length).toBe(0);
    });

    it('should load favorites from localStorage on initialization', () => {
      // Set favorites in localStorage first
      localStorage.setItem('photolib_favorites', JSON.stringify([mockPhoto]));

      // Instantiate a new service instance to trigger initialization
      const newService = TestBed.runInInjectionContext(() => new PhotoService());
      expect(newService.getFavorites().length).toBe(1);
      expect(newService.isFavorite(mockPhoto.id)).toBeTrue();
    });
  });

  // Test HTTP calls
  describe('HTTP API calls', () => {
    it('should get photos list from picsum API', (done) => {
      const mockPhotos: Photo[] = [mockPhoto];

      service.getPhotos(1).subscribe(photos => {
        expect(photos.length).toBe(1);
        expect(photos[0].author).toBe('John Doe');
        done();
      });

      const req = httpMock.expectOne('https://picsum.photos/v2/list?page=1&limit=12');
      expect(req.request.method).toBe('GET');
      req.flush(mockPhotos);
    });

    it('should get photo details by ID', (done) => {
      service.getPhotoById('12').subscribe(photo => {
        expect(photo).toBeTruthy();
        expect(photo?.id).toBe('12');
        done();
      });

      const req = httpMock.expectOne('https://picsum.photos/id/12/info');
      expect(req.request.method).toBe('GET');
      req.flush(mockPhoto);
    });
  });
});
