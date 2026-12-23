import {useState} from "react";

function CalorieCounterForm() {
    let [newCalories, setCalories] = useState(2000);
    const [newError, setError] = useState("");
    let [newMeal, setMeal] = useState("");

    function addMeal() {
        if(newCalories <= 0) {
            setError("Number of calories must be greater than 0");
            return;
        }

        if(newMeal.trim() === ""){
            setError("Meal is empty");
            return;
        }

        setError("");
    }

    return(
        <>
            <div>
                <input onInput={ (e) => setCalories(e.target.value)} type="text" placeholder="Enter a calorie goal"/>

                <input onInput={ (e) => setMeal(e.target.value)} type="text" placeholder="Enter a meal name"/>

                <input type="number" placeholder="Enter a meal calorie"/>

                <select>
                    <option value="breakfast">Breakfast</option>
                    <option value="lunch">Lunch</option>
                    <option value="dinner">Dinner</option>
                    <option value="snack">Snack</option>
                </select>

                <button onClick={ addMeal }>Result</button>
            </div>

            <div>
                {newError && <p style={{ color: "red" }}>{newError}</p>}
            </div>

        </>
    )
}

export default CalorieCounterForm;