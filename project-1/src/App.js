import Products from './Components/Products'

let name = "Vica";

function clickOnButton() {
    console.log("clicked");
}

function changeName(e) {
    console.log(e.target.value);
}

function App() {
  return (
      <>
          <Products tax="20"/>

          <button onClick={ clickOnButton }>{ name }</button>

          <input type="text" onInput={ changeName } />
      </>
  );
}

export default App;
