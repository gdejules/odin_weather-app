import { getCelciusData, getFahrenheitData } from "./weather.js";
import { renderData } from "./render.js";
import "./style.css";

const locationForm = document.querySelector("#form");
const locationInput = document.querySelector("#location");
const tempSwitch = document.querySelector("#temp");
const weatherDisplay = document.querySelector(".data-display");

locationForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const formData = new FormData(e.target);
  const location = formData.get("location");
  if (!location) return;
  const encodedValue = encodeURIComponent(location);
  console.log(encodedValue);

  try {
    const weatherData = tempSwitch.checked
      ? await getFahrenheitData(encodedValue)
      : await getCelciusData(encodedValue);

    const report = await renderData(weatherData);
    weatherDisplay.replaceChildren(report);
  } catch (error) {
    console.error(error);
    weatherDisplay.textContent =
      "Unable to load weather. Check the location and try again.";
  }

  locationForm.reset();
});
