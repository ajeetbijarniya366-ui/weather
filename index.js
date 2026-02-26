

async function getWeather(){
    let city = document.getElementById("city").value;
    const geo = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}`);
     const geoData =await geo.json();

     if(!geoData.results){
        alert("city not found");
        return;
     }
      const lat = geoData.results[0].latitude;
      const lon = geoData.results[0].longitude;

      const  weather = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`);

      const weatherData = await weather .json();

      document .getElementById("card").style.display = "block";

document.getElementById("cityname").innerText = geoData.results[0]. name;
document.getElementById("temp").innerText = "Temperature = "+ weatherData.current_weather.temperature;
document.getElementById("wind").innerText = "wind speed = " + weatherData.current_weather.weatherspeed + "km/h";
   

}