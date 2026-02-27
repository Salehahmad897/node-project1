const axios = require('axios');
const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

/**
 * Fetches all required data using the validated API Key
 */
async function getWeatherData(country) {
    // Your validated API Key
    const apiKey = 'b9be9150a7959ee97be87673803dde0c'; 
    
    // API URL with Metric units for Celsius
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(country.trim())}&appid=${apiKey}&units=metric`;

    try {
        const response = await axios.get(url);
        
        // Extracting data from the API response
        const { coord, main, name, sys, weather } = response.data;

        // Displaying the data in a clean format
        console.log(`\n================================`);
        console.log(`✅ DATA FETCHED FOR: ${name}`);
        console.log(`--------------------------------`);
        console.log(`🌍 Country/Code : ${sys.country}`);
        console.log(`🌡️  Temperature  : ${main.temp}°C`);
        console.log(`☁️  Description  : ${weather[0].description}`);
        console.log(`📍 Latitude     : ${coord.lat}`);
        console.log(`📍 Longitude    : ${coord.lon}`);
        console.log(`================================\n`);

    } catch (error) {
        // Professional Error Handling
        if (error.response) {
            const status = error.response.status;
            if (status === 404) {
                console.error(`❌ Error: Country "${country}" not found. Please try again.`);
            } else if (status === 401) {
                console.error("❌ Error: Unauthorized. Please check if the API key is active.");
            } else {
                console.error(`❌ Server Error: Status Code ${status}`);
            }
        } else if (error.request) {
            console.error("❌ Network Error: Unable to reach the server. Check your internet.");
        } else {
            console.error("❌ Unexpected Error:", error.message);
        }
    } finally {
        rl.close();
    }
}

// Start User Interaction
rl.question('Please enter the name of the country: ', (answer) => {
    if (answer.trim()) {
        getWeatherData(answer);
    } else {
        console.log("Error: Country name cannot be empty!");
        rl.close();
    }
});