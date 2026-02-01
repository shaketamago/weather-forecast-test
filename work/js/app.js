const hokkaidoURL = "https://www.jma.go.jp/bosai/forecast/data/forecast/011000.json";
const tokyoURL = "https://www.jma.go.jp/bosai/forecast/data/forecast/130000.json";
const aichiURL = "https://www.jma.go.jp/bosai/forecast/data/forecast/230000.json";
const osakaURL = "https://www.jma.go.jp/bosai/forecast/data/forecast/270000.json";


const getweather = document.getElementById("get-weather");
const cityselect = document.getElementById("city-select");
getweather.addEventListener("click",(event)=>{
    if(cityselect.value === "011000"){
        fetch(hokkaidoURL)
        .then(function(response) {
            return response.json();
         })

        .then(function(weather) {
            document.getElementById("publishingOffice").lastElementChild.textContent = weather[0].publishingOffice;
            document.getElementById("reportDatetime").lastElementChild.textContent = weather[0].reportDatetime;
            document.getElementById("targetArea").lastElementChild.textContent = weather[0].timeSeries[0].areas[0].area.name;
            document.getElementById("todayHighTemperature").lastElementChild.textContent = weather[0].timeSeries[2].areas[0].temps[1]+ "℃";
            document.getElementById("todayLowTemperature").lastElementChild.textContent = weather[0].timeSeries[2].areas[0].temps[0]+ "℃";
            document.getElementById("today").lastElementChild.textContent = weather[0].timeSeries[0].areas[0].weathers[0];
            document.getElementById("tomorrow").lastElementChild.textContent = weather[0].timeSeries[0].areas[0].weathers[1];
            document.getElementById("dayAfterTomorrow").lastElementChild.textContent = weather[0].timeSeries[0].areas[0].weathers[2];

        })

        .catch(error => console.error('エラー:', error));

    }else if(cityselect.value === "130000"){
        fetch(tokyoURL)
        .then(function(response) {
            return response.json();
         })

        .then(function(weather) {
            document.getElementById("publishingOffice").lastElementChild.textContent = weather[0].publishingOffice;
            document.getElementById("reportDatetime").lastElementChild.textContent = weather[0].reportDatetime;
            document.getElementById("targetArea").lastElementChild.textContent = weather[0].timeSeries[0].areas[0].area.name;
            document.getElementById("todayHighTemperature").lastElementChild.textContent = weather[0].timeSeries[2].areas[0].temps[1]+ "℃";
            document.getElementById("todayLowTemperature").lastElementChild.textContent = weather[0].timeSeries[2].areas[0].temps[0]+ "℃";
            document.getElementById("today").lastElementChild.textContent = weather[0].timeSeries[0].areas[0].weathers[0];
            document.getElementById("tomorrow").lastElementChild.textContent = weather[0].timeSeries[0].areas[0].weathers[1];
            document.getElementById("dayAfterTomorrow").lastElementChild.textContent = weather[0].timeSeries[0].areas[0].weathers[2];

        })

        .catch(error => console.error('エラー:', error));

    }else if(cityselect.value === "230000"){
        fetch(aichiURL)
        .then(function(response) {
            return response.json();
         })

        .then(function(weather) {
            document.getElementById("publishingOffice").lastElementChild.textContent = weather[0].publishingOffice;
            document.getElementById("reportDatetime").lastElementChild.textContent = weather[0].reportDatetime;
            document.getElementById("targetArea").lastElementChild.textContent = weather[0].timeSeries[0].areas[0].area.name;
            document.getElementById("todayHighTemperature").lastElementChild.textContent = weather[0].timeSeries[2].areas[0].temps[1]+ "℃";
            document.getElementById("todayLowTemperature").lastElementChild.textContent = weather[0].timeSeries[2].areas[0].temps[0]+ "℃";
            document.getElementById("today").lastElementChild.textContent = weather[0].timeSeries[0].areas[0].weathers[0];
            document.getElementById("tomorrow").lastElementChild.textContent = weather[0].timeSeries[0].areas[0].weathers[1];
            document.getElementById("dayAfterTomorrow").lastElementChild.textContent = weather[0].timeSeries[0].areas[0].weathers[2];

        })

        .catch(error => console.error('エラー:', error));

    }else if(cityselect.value === "270000"){
        fetch(osakaURL)
        .then(function(response) {
            return response.json();
         })

        .then(function(weather) {
            document.getElementById("publishingOffice").lastElementChild.textContent = weather[0].publishingOffice;
            document.getElementById("reportDatetime").lastElementChild.textContent = weather[0].reportDatetime;
            document.getElementById("targetArea").lastElementChild.textContent = weather[0].timeSeries[0].areas[0].area.name;
            document.getElementById("todayHighTemperature").lastElementChild.textContent = weather[0].timeSeries[2].areas[0].temps[1]+ "℃";
            document.getElementById("todayLowTemperature").lastElementChild.textContent = weather[0].timeSeries[2].areas[0].temps[0]+ "℃";
            document.getElementById("today").lastElementChild.textContent = weather[0].timeSeries[0].areas[0].weathers[0];
            document.getElementById("tomorrow").lastElementChild.textContent = weather[0].timeSeries[0].areas[0].weathers[1];
            document.getElementById("dayAfterTomorrow").lastElementChild.textContent = weather[0].timeSeries[0].areas[0].weathers[2];

        })
        
        .catch(error => console.error('エラー:', error));
        
    }
    

});



