import { getCelciusData, getFahrenheitData } from "./weather.js";
import { renderData } from "./render.js";
import "./style.css";

const locationForm = document.querySelector("#form");
const tempSwitch = document.querySelector("#temp");
const weatherDisplay = document.querySelector(".data-display");
let locationInput = " ";

locationForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const formData = new FormData(e.target);
  const location = formData.get("location");
  console.log(location);
  if (!location) return;
  const encodedValue = encodeURIComponent(location);
  locationInput = encodedValue;
  console.log(locationInput);

  try {
    const weatherData = tempSwitch.checked
      ? await getFahrenheitData(locationInput)
      : await getCelciusData(locationInput);

    const report = await renderData(weatherData);
    weatherDisplay.replaceChildren(report);
  } catch (error) {
    console.error(error);
    weatherDisplay.textContent =
      "Unable to load weather. Check the location and try again.";
  }

  locationForm.reset();
  return locationInput;
});

tempSwitch.addEventListener("click", async (e) => {
  if (!locationInput) return;

  try {
    const weatherData = tempSwitch.checked
      ? await getFahrenheitData(locationInput)
      : await getCelciusData(locationInput);

    const report = await renderData(weatherData);
    weatherDisplay.replaceChildren(report);
  } catch (error) {
    console.error(error);
    weatherDisplay.textContent =
      "Unable to load weather. Check the location and try again.";
  }
});
