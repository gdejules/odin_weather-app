export async function getCelciusData(location) {
  try {
    const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?unitGroup=metric&include=current&key=LGXBXNA8FH8JQ63D8XXVR5TS8&contentType=json`;
    const response = await fetch(url);
    const weatherData = await response.json();
    // console.log(weatherData);
    // const dataObject = weatherData.currentConditions;
    // console.log(dataObject);
    return weatherData;
  } catch (error) {
    console.error(error);
  }
}

export async function getFahrenheitData(location) {
  try {
    const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?unitGroup=us&include=current&key=LGXBXNA8FH8JQ63D8XXVR5TS8&contentType=json`;
    const response = await fetch(url);
    const weatherData = await response.json();
    // console.log(weatherData);
    // const dataObject = weatherData.currentConditions;
    // console.log(dataObject);
    return weatherData;
  } catch (error) {
    console.error(error);
  }
}
