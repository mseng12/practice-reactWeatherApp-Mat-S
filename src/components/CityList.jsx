function CityList({ onSelectCity }) {
    const cities = [
        { label: "New York", value: "NewYork" },
        { label: "London", value: "London" },
        { label: "Tokyo", value: "Tokyo" }
    ];

    return (
        <section className="city-list">
            <h2>Choose a City</h2>

            <div className="city-buttons">
                {cities.map((city) => (
                    <button
                        key={city.value}
                        onClick={() => onSelectCity(city.value)}
                    >
                        {city.label}
                    </button>
                ))}
            </div>
        </section>
    );
}

export default CityList;