// CONFIGURAÇÕES
const apiKey = 'ddbd3402d3b2e4c51170d6ccb96ec618'; // <--- COLAR A CHAVE AQUI
const apiCountryURL = 'https://countryflagsapi.com/png/';

// SELEÇÃO DE ELEMENTOS
const cityInput = document.getElementById('cidade-input');
const searchBtn = document.getElementById('botao-busca');

const cityElement = document.getElementById('cidade');
const tempElement = document.getElementById('temperatura');
const descElement = document.getElementById('descricao');
const weatherIconElement = document.getElementById('icone-clima');
const humidityElement = document.getElementById('umidade');
const windElement = document.getElementById('vento');
const weatherContainer = document.getElementById('resultado-clima');

// FUNÇÕES
const getWeatherData = async (city) => {
   
    const apiWeatherURL = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}&lang=pt_br`;

    const res = await fetch(apiWeatherURL);
    const data = await res.json();

    return data;
};

const showWeatherData = async (city) => {
    weatherContainer.style.display = "none";
    
    try {
        const data = await getWeatherData(city);

        if (data.cod !== 200) {
            alert(`Erro: ${data.message}`); 
            return;
        }

        cityElement.innerText = data.name;
        tempElement.innerText = parseInt(data.main.temp);
        descElement.innerText = data.weather[0].description;
        weatherIconElement.setAttribute(
            "src",
            `http://openweathermap.org/img/wn/${data.weather[0].icon}.png`
        );
        humidityElement.innerText = data.main.humidity;
        windElement.innerText = data.wind.speed;

        weatherContainer.style.display = "block";

    } catch (erro) {
        console.error("Erro grave:", erro);
        alert("Ops! Algo deu errado na conexão.");
    }
};

// EVENTOS
searchBtn.addEventListener('click', (e) => {
    e.preventDefault();
    const city = cityInput.value;

    if (city) {
        showWeatherData(city);
    }
});

cityInput.addEventListener('keyup', (e) => {
    if (e.code === "Enter") {
        const city = e.target.value;
        showWeatherData(city);
    }
});