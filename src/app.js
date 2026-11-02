import "./style.css";

async function getWeatherData(location) {
    try {
        const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?unitGroup=metric&include=current&key=LGXBXNA8FH8JQ63D8XXVR5TS8&contentType=json`;
        const response = await fetch(url);
        const weatherData = await response.json();
        console.log(weatherData);
    } catch (error) {
        console.error(error);
    }
}

const locationForm = document.querySelector('#location-form');
const locationInput = document.querySelector("#location");

locationForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);
    const location = formData.get('location');
    console.log(location);

    const encodedValue = encodeURIComponent(location);
            console.log(encodedValue);

    getWeatherData(encodedValue);

    locationForm.reset();
})
