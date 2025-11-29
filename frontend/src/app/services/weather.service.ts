import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

const API = 'http://localhost:4000/api';

@Injectable({
    providedIn: 'root'
})
export class WeatherService {
    constructor(private http: HttpClient) { }

    getCurrentWeather(): Observable<any> {
        return this.http.get(`${API}/weather/current`);
    }
}
