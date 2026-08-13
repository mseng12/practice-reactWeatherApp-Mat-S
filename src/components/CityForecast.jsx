import { useEffect, useRef, useState } from "react";

const weatherData = {
    NewYork: {
        name: "New York",
        summary: "Sunny, 25°C",
        details: "Clear skies throughout the day with mild temperatures."
    },
    London: {
        name: "London",
        summary: "Cloudy, 18°C",
        details: "Overcast with occasional light rain in the afternoon."
    },
    Tokyo: {
        name: "Tokyo",
        summary: "Rainy, 22°C",
        details: "Continuous rain expected throughout the day."
    }
};

function CityForecast({ selectedCity, onBack }) {
    const [forecast, setForecast] = useState(null);
    const detailsRef = useRef(null);

    useEffect(() => {
        if (!selectedCity) {
            setForecast(null);
            return;
        }

        const cityForecast = weatherData[selectedCity];

        if (cityForecast) {
            setForecast(cityForecast);
        } else {
            setForecast({
                name: "Unknown City",
                summary: "Forecast unavailable",
                details: "No weather data could be found for this city."
            });
        }
    }, [selectedCity]);

    function scrollToDetails() {
        detailsRef.current.scrollIntoView({ behavior: "smooth" });
    }

    if (!forecast) {
        return null;
    }

    return (
        <section className="forecast-card">
            <h2>{forecast.name} Forecast</h2>
            <p className="summary">{forecast.summary}</p>

            <button onClick={scrollToDetails}>View Details</button>
            <button onClick={onBack} className="back-button">
                Back to Cities
            </button>

            <div ref={detailsRef} className="details-section">
                <h3>Detailed Weather</h3>
                <p>{forecast.details}</p>
            </div>
        </section>
    );
}

export default CityForecast;