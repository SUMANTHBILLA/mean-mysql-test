import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { WeatherService } from './weather.service';

describe('WeatherService', () => {
    let service: WeatherService;
    let httpMock: HttpTestingController;

    beforeEach(() => {
        TestBed.configureTestingModule({
            imports: [HttpClientTestingModule],
            providers: [WeatherService]
        });
        service = TestBed.inject(WeatherService);
        httpMock = TestBed.inject(HttpTestingController);
    });

    afterEach(() => {
        httpMock.verify();
    });

    it('should be created', () => {
        expect(service).toBeTruthy();
    });

    it('should get current weather', () => {
        const mockWeather = { current_weather: { temperature: 25 } };

        service.getCurrentWeather().subscribe((weather: any) => {
            expect(weather).toEqual(mockWeather);
        });

        const req = httpMock.expectOne('http://localhost:4000/api/weather/current');
        expect(req.request.method).toBe('GET');
        req.flush(mockWeather);
    });
});
