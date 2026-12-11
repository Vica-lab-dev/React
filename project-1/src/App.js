import Products from './Components/Products'

let name = "Vica";

function clickOnButton() {
    console.log("clicked");
}

function App() {
  return (
      <>
          <Products tax="20"/>

          <button onClick={ clickOnButton }>{ name }</button>
      </>
  );
}

export default App;
