import {useState} from "react";

function Weather() {
    let [country, setCountry] = useState("");
    let [city, setCity] = useState("");
    let [temperature, setTemperature] = useState("");
    let [cities, setCities] = useState([]);

    function addCity() {
        if(country === "" || city === "" || temperature === "") {
            return;
        }

        const newCity = [{
            name: city,
            country: country,
            temperature: temperature,
        }];

        setCities(currentCities => [
            ...currentCities,
            ...newCity,
        ])
    }

    return (
        <>
            <input type="text" onInput={ (e) => setCountry(e.currentTarget.value)}/>
            <input type="text" onInput={ (e) => setCity(e.currentTarget.value)}/>
            <input type="number" onInput={ (e) => setTemperature(e.currentTarget.value)}/>
            <button onClick={ addCity }>Add city</button>

            <div>
                <ol>
                     { cities.map(city => (
                        <li>{ city.name }</li>
                    )) }
                </ol>
            </div>

        </>
    )
}

export default Weather;