//https://api.openweathermap.org/data/2.5/weather?lat={lat}&lon={lon}&appid={API key}


const API_KEY="39dddf9cff5cfdd805e00028b38de840";
getWeatherData=()=>{
    const city =document.getElementById('city-input').value;
    console.log(city);

    if(city===""){
        alert("Pleace enter the cityname");
       return;
    }
    const url=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;
    fetch(url)
    .then(response=> response.json())
    .then(data=>{
            document.getElementById('city-name').innerText=data.name;
    document.getElementById('weather-type').innerText=`${data.weather[0].description}`;
    document.getElementById('temp').innerText=`${data.main.temp}`;
    document.getElementById('min-temp').innerText=`${data.main.temp_min}`;
    document.getElementById('max-temp').innerText=`${data.main.tem_max}`;  
    })
    .catch(error =>console.error(error));
};
// const rainContainer = document.getElementById("rain");

// for (let i = 0; i < 150; i++) {
//   let drop = document.createElement("div");
//   drop.classList.add("drop");

//   drop.style.left = Math.random() * 100 + "vw";
//   drop.style.animationDuration = (0.5 + Math.random()) + "s";
//   drop.style.opacity = Math.random();
//    rainContainer.appendChild(drop);
// }