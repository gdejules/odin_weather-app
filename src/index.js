import "./style.css";

const location = 'Denpasar'

async function getWeatherData(location) {
    try {
        const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?unitGroup=metric&key=LGXBXNA8FH8JQ63D8XXVR5TS8&include=current`;
        const response = await fetch(url);
        const weatherData = await response.json();
        console.log(weatherData);
    } catch (error) {
        console.error(error);
    }
}

getWeatherData(location);