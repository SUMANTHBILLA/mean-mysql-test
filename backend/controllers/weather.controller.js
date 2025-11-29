



async function getCurrentWeather(req, res) {



    const mockData = {
        current_weather: {
            temperature: 24.5,
            windspeed: 12.0,
            winddirection: 180,
            time: new Date().toISOString()
        }
    };


    setTimeout(() => {
        return res.json(mockData);
    }, 1000);
}

module.exports = { getCurrentWeather };