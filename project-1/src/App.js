import Products from './Components/Products'
import { useState } from 'react'

function clickOnButton() {
    console.log("clicked");
}

function App() {

    let [name, setName] = useState("Hello World!");

    function changeName(e) {
        setName(e.target.value);
    }

    let [taxValue, setTax] = useState(0);

    function changeTax(e) {
        setTax(e.target.value);
    }

    return (
      <>
          <Products tax={taxValue}/>

          <button onClick={ clickOnButton }>{ name }</button>

          <h3>My name is { name }</h3>

          <input type="text" onInput={ changeName } />

          <input type="text" placeholder="Enter a new tax" onInput={ changeTax } />
      </>
  );
}

export default App;
