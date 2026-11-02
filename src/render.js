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

export async function renderData(weatherData) {
  const report = document.createElement("div");
  report.classList.add("report");

  const iconName = weatherData?.icon;
  const iconWrapper = document.createElement("div");
  iconWrapper.classList.add("main-icon");

  const iconText = document.createElement("span");
  iconText.textContent = iconName ?? "Unknown conditions";
  report.append(iconWrapper, iconText);

  const loadIcon = iconLoaders[iconName];
  if (loadIcon) {
    const iconModule = await loadIcon();
    const image = document.createElement("img");
    image.src = iconModule.default;
    image.alt = iconName.replaceAll("-", " ");
    iconWrapper.appendChild(image);
  }

  return report;
}
