import Products from './Components/Products'
import { useState } from 'react'
import "bootstrap/dist/css/bootstrap.min.css"

function clickOnButton() {
    console.log("clicked");
}

function App() {

    let [name, setName] = useState("Hello World!");
    let [taxValue, setTax] = useState(0);

    return (
      <>
          <Products tax={taxValue}/>

          <button className="btn btn-primary" onClick={ clickOnButton }>{ name }</button>

          <h3>My name is { name }</h3>

          <input type="text" onInput={ (e) => setName(e.target.value) } />

          <input type="text" placeholder="Enter a new tax" onInput={ (e) => setTax(e.target.value) } />
      </>
  );
}

export default App;
