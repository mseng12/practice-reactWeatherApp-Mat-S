import { useState } from "react";
import CityList from "./components/CityList";
import CityForecast from "./components/CityForecast";
import "./App.css";

function App() {
    const [selectedCity, setSelectedCity] = useState("");

    function handleSelectCity(city) {
        setSelectedCity(city);
    }

    function handleBackToCities() {
        setSelectedCity("");
    }

    return (
        <main className="app-container">
            <h1>React Weather App</h1>

            <CityList onSelectCity={handleSelectCity} />

            <CityForecast
                selectedCity={selectedCity}
                onBack={handleBackToCities}
            />
        </main>
    );
}

export default App;
