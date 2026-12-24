import {useState} from "react";

function CalorieCounterForm() {
    let [value, setValue] = useState({});
    let [calorieGoal, setCalories] = useState(2000);
    let [calorieCounter, setCalorieCounter] = useState("");
    const [newError, setError] = useState("");
    let [newMeal, setMeal] = useState("");
    const [selectMeal, setSelectMeal] = useState("Breakfast");

    const mealTypes =  [
        "Breakfast",
        "Lunch",
        "Dinner",
        "Snack",
    ]

    function addMeal() {
        if(calorieCounter <= 0) {
            setError("Number of calories must be greater than 0");
            return;
        }

        if(newMeal.trim() === ""){
            setError("Meal is empty");
            return;
        }

        setError("");

        let addNewMeal = {[ newMeal] : calorieCounter};


        setValue( value => ({
            ...value,
            ...addNewMeal,
        }) );

        setMeal("");
        setCalories(2000);
        setCalorieCounter("");
    }

    return(
        <>
            <div>
                <input onInput={ (e) => setCalories(e.target.value)} type="number" value={calorieGoal} placeholder="Enter a calorie goal"/>

                <input onInput={ (e) => setMeal(e.target.value)} type="text" value={newMeal} placeholder="Enter a meal name"/>

                <input onInput={ (e) => setCalorieCounter(e.target.value)} type="number" value={calorieCounter} placeholder="Enter a meal calorie"/>

                <select onChange={(e) => setSelectMeal(e.target.value)}>
                    { mealTypes.map(( meal) =>  (
                        <option key={ meal } value={ meal }>
                            { meal }
                        </option>
                        ))}
                </select>

                <button onClick={ addMeal }>Result</button>
            </div>

            <div>
                {newError && <p style={{ color: "red" }}>{newError}</p>}
            </div>

            <div>
                {Object.entries(value).map(([meal, calories]) => {
                    return(
                            <p key={meal}>
                                {meal} - {calories} calories
                            </p>
                    )
                })}
            </div>
        </>
    )
}

export default CalorieCounterForm;