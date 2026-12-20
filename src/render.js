const tempSwitch = document.querySelector("#temp");

const iconLoaders = {
  snow: () => import("./assets/icons/snow.svg"),
  rain: () => import("./assets/icons/rain.svg"),
  fog: () => import("./assets/icons/fog.svg"),
  wind: () => import("./assets/icons/wind.svg"),
  cloudy: () => import("./assets/icons/cloudy.svg"),
  "partly-cloudy-day": () => import("./assets/icons/partly-cloudy-day.svg"),
  "partly-cloudy-night": () => import("./assets/icons/partly-cloudy-night.svg"),
  "clear-day": () => import("./assets/icons/clear-day.svg"),
  "clear-night": () => import("./assets/icons/clear-night.svg"),
};

// const weatherStatus = {
//   snow: "Snow",
//   rain: "Rain",
//   fog: "Fog",
//   wind: "Wind",
//   cloudy: "Cloudy",
//   "partly-cloudy-day": "Partly cloudy day",
//   "partly-cloudy-night": "Partly cloudy night",
//   "clear-day": "Clear day",
//   "clear-night": "Clear night",
// };

function status(icon) {
  const status = icon.replaceAll("-", " ");
  const capitalizedStatus = status.charAt(0).toUpperCase() + status.slice(1);
  return capitalizedStatus;
}

export async function renderData(weatherData) {
  const report = document.createElement("div");
  report.classList.add("report");
  const statusInfo = document.createElement("div");
  statusInfo.classList.add("status-info");
  const mainInfo = document.createElement("div");
  mainInfo.classList.add("main-info");
  const suppInfo = document.createElement("div");
  suppInfo.classList.add("supporting-info");

  const location = document.createElement("h3");
  location.classList.add("location-display");
  location.textContent = weatherData?.resolvedAddress;
  console.log(weatherData.resolvedAddress);

  const iconName = weatherData?.currentConditions.icon;
  const iconWrapper = document.createElement("div");
  iconWrapper.classList.add("main-icon");

  const iconText = document.createElement("span");
  iconText.classList.add("weather-status"); //add class for capitalize styling
  iconText.textContent = iconName ? status(iconName) : "Unknown conditions";
  mainInfo.append(iconWrapper, iconText);

  const temp = document.createElement("div");
  temp.classList.add("temp-number");
  temp.textContent = `${weatherData.currentConditions.temp}${tempSwitch.checked ? "°F" : "°C"}`;
  const tempText = document.createElement("span");
  tempText.textContent = "Temperature";
  tempText.classList.add("temp-text");

  const feelsLike = document.createElement("div");
  feelsLike.classList.add("feels-number");
  feelsLike.textContent = `${weatherData.currentConditions.feelslike}${tempSwitch.checked ? "°F" : "°C"}`;
  const feelsText = document.createElement("span");
  feelsText.textContent = "Feels like";
  feelsText.classList.add("feels-text");

  const humid = document.createElement("div");
  humid.classList.add("humid-number");
  humid.textContent = `${weatherData.currentConditions.humidity}%`;
  const humidityText = document.createElement("span");
  humidityText.textContent = "Humidity";
  humidityText.classList.add("humid-text");

  suppInfo.append(temp, tempText, feelsLike, feelsText, humid, humidityText);

  statusInfo.append(mainInfo, suppInfo);

  const loadIcon = iconLoaders[iconName];
  if (loadIcon) {
    const iconModule = await loadIcon();
    const image = document.createElement("img");
    image.classList.add("weather-icon");
    image.src = iconModule.default;
    image.alt = iconName.replaceAll("-", " ");
    iconWrapper.appendChild(image);
  }

  report.append(location, statusInfo);
  return report;
}
