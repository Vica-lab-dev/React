import Products from './Components/Products'
import { useState } from 'react'
import "bootstrap/dist/css/bootstrap.min.css"

function App() {

    let [taxValue, setTax] = useState(0);

    return (
      <div className="container">
          <Products tax={taxValue}/>

          <div className="mt-2">
              <input className="form-control d-flex justify-content-center" type="text" placeholder="Enter a new tax" onInput={ (e) => setTax(e.target.value) } />
          </div>
      </div>
  );
}

export default App;
