function calorieCounterForm() {
    return(
        <>
            <div>
                <input type="text" placeholder="Enter a calorie goal"/>

                <select>
                    <option value="breakfast">Breakfast</option>
                    <option value="lunch">Lunch</option>
                    <option value="dinner">Dinner</option>
                    <option value="snack">Snack</option>
                </select>

                <button>Result</button>
            </div>
        </>
    )
}

export default calorieCounterForm;