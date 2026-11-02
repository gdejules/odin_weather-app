import "./style.css";
// import { getCelciusData, getFahrenheitData } from "./weather";

// async function getWeatherData(location) {
//     try {
//         const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?unitGroup=metric&include=current&key=LGXBXNA8FH8JQ63D8XXVR5TS8&contentType=json`;
//         const response = await fetch(url);
//         const weatherData = await response.json();
//         console.log(weatherData);
//     } catch (error) {
//         console.error(error);
//     }
// }

const locationForm = document.querySelector('#form');
const locationInput = document.querySelector("#location");
const tempSwitch = document.querySelector("#temp");

locationForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);
    const location = formData.get('location');
    const encodedValue = encodeURIComponent(location);
    console.log(encodedValue);

    if(tempSwitch.checked) {
        import("./weather.js").then(({ getFahrenheitData }) => {
            getFahrenheitData(encodedValue);
            console.log("fahrenheit");
        })
    } else {
        import("./weather.js").then(({ getCelciusData }) => {
            getCelciusData(encodedValue);
            console.log("celsius");
        })
    }
    // getWeatherData(encodedValue);

    locationForm.reset();
})
