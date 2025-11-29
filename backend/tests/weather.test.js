const weatherController = require('../controllers/weather.controller');
const httpMocks = require('node-mocks-http');

describe('Weather Controller Unit Tests', () => {
    let req, res;

    beforeEach(() => {
        req = httpMocks.createRequest();
        res = httpMocks.createResponse();
    });

    it('should return weather data', (done) => {
        // Since the controller uses setTimeout, we need to handle async
        // However, node-mocks-http doesn't easily wait for setTimeout inside the controller
        // We can use jest.useFakeTimers() to fast-forward time
        jest.useFakeTimers();

        weatherController.getCurrentWeather(req, res);

        jest.runAllTimers();

        expect(res.statusCode).toBe(200);
        const data = res._getJSONData();
        expect(data.current_weather).toBeDefined();
        expect(data.current_weather.temperature).toBe(24.5);

        jest.useRealTimers();
        done();
    });
});
