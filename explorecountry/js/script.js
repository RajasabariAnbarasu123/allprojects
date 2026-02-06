let countries = [];
let filteredCountries = [];
let currentPage = 1;
const itemsPerPage = 16;
const apiKey =""; // Insert your AccuWeather API key here

async function fetchData() {
    try {
        const response = await fetch("https://restcountries.com/v3.1/independent?status=true");
        countries = await response.json();
        filteredCountries = [...countries];
        renderPage(1);
        renderPagination();
    }
    catch (err) {
        console.error(err);
    }
}

function renderPage(page) {
    currentPage = page;
    const start = (page - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    const pageData = filteredCountries.slice(start, end);
    const cardContainer = document.getElementById("cardContainer");
    cardContainer.innerHTML = pageData.map(country => `
        <div class="country-card" onclick='openModal(${JSON.stringify(country)})'>
            <img src="${country.flags.png}" alt="">
            <h2>${country.name.common}</h2>
        </div>
    `).join("");
}

function renderPagination() {
    const totalPages = Math.ceil(filteredCountries.length / itemsPerPage);
    const pagination = document.getElementById("pagination");
    pagination.innerHTML = "";
    for (let i = 1; i <= totalPages; i++) {
        const btn = document.createElement("button");
        btn.innerText = i;
        if (i === currentPage){
            btn.classList.add("active");
        }
        btn.onclick = () => {
            renderPage(i);
            renderPagination();
        };
        pagination.appendChild(btn);
    }
}

function openModal(country) {
    const currency = country.currencies ? Object.values(country.currencies)[0] : null;
    document.getElementById("modalBody").innerHTML = `
        <h2 id="modalname">${country.name.official}</h2>
        <br/>
        <p><b>Capital:</b> ${country.capital?.[0] || "N/A"}</p>
        <p><b>Currency:</b> ${currency ? currency.name + " (" + currency.symbol + ")" : "N/A"}</p>
        <p><b>Latitude:</b> ${country.latlng?.[0]}</p>
        <p><b>Longitude:</b> ${country.latlng?.[1]}</p>
        <p><b>Borders:</b> ${country.borders?.join(", ") || "None"}</p>
        <b id="weather">Weather:&nbsp</b><p id="temp"> ${getWeather(country.latlng?.[0], country.latlng?.[1])}</p>
    `;
    document.getElementById("modal").style.display = "block";
}

function closeModal() {
    document.getElementById("modal").style.display = "none";
}

async function getWeather(lat,lon) {
    try {
        const locationRes = await fetch(
            `https://dataservice.accuweather.com/locations/v1/cities/geoposition/search?apikey=${apiKey}&q=${lat},${lon}`
        );
        const locationData = await locationRes.json();
        const locationKey = locationData.Key;
        const weatherRes = await fetch(
            `https://dataservice.accuweather.com/currentconditions/v1/${locationKey}?apikey=${apiKey}`
        );
        const weatherData = await weatherRes.json();
        document.getElementById("temp").innerHTML = weatherData[0].Temperature.Metric.Value + " °C";
    } 
    catch(error) {
        console.error("Weather error:", error);
    }
}

function handleSearch(e) {
    const value = e.target.value.toLowerCase().trim();
    filteredCountries = value ? countries.filter(c =>
        c.name.common.toLowerCase().startsWith(value)
    ):[...countries];
    currentPage = 1;
    renderPage(currentPage);
    renderPagination();
}

fetchData();