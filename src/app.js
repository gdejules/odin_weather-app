import { getCelciusData, getFahrenheitData } from "./weather.js";
import { renderData } from "./render.js";
import "./style.css";

const locationForm = document.querySelector("#form");
const tempSwitch = document.querySelector("#temp");
const weatherDisplay = document.querySelector(".data-display");
let locationInput;

// loading components
const loadingAnim = document.createElement("div");
loadingAnim.classList.add("loading");
const loadingText = document.createElement("p");
loadingText.classList.add("loading-text");
loadingText.textContent = "Loading weather report...";
const loadingProg = document.createElement("div");
loadingProg.classList.add("progress-container");
const progBar = document.createElement("div");
progBar.id = "progress-bar";
progBar.classList.add("progress-bar");
loadingProg.append(progBar);
loadingAnim.append(loadingText, loadingProg);

locationForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  weatherDisplay.replaceChildren(loadingAnim);
  const bar = document.getElementById("progress-bar");
  let progress = 0.05;

  bar.style.setProperty("--progress", progress);
  bar.classList.add("is-loading");

  const trickleInterval = setInterval(() => {
    const remaining = 0.9 - progress;
    progress += remaining * 0.15;
    bar.style.setProperty("--progress", progress.toFixed(3));
  }, 250);

  const formData = new FormData(e.target);
  const location = formData.get("location");

  if (!location) return;
  const encodedValue = encodeURIComponent(location);
  locationInput = encodedValue;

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
  } finally {
    clearInterval(trickleInterval);
    bar.style.setProperty("--progress", 1);

    setTimeout(() => {
      bar.classList.remove("is-loading");
      setTimeout(() => {
        bar.style.setProperty("--progress", 0);
      }, 300);
    }, 350);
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
