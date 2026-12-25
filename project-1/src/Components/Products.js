import React from "react";
import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css"

function Products(props) {

    let [products, setProducts] = useState({
        'iPhone 14': 1000,
        'iPhone 15': 1250,
        'Samsung S23 Ultra': 1100
    });

    let[newProductName, setNewProductName] = useState("");
    let[newProductPrice, setNewProductPrice] = useState("");
    let [infoMessage, setInfoMessage] = useState();

    function addProduct() {
        if(newProductName === "") {
            return;
        }

        if(newProductPrice === "") {
            return;
        }

        let newProduct = {[ newProductName ]: parseInt(newProductPrice)};

        setProducts( currentProducts => ({
            ...currentProducts,
            ...newProduct,
        }) );
    }

    function search(e) {
        const searchTerm = e.currentTarget.value.toLowerCase();
        const productNames = Object.keys(products);

        for(let product in productNames) {
            let productName = productNames[product].toLowerCase();

            if(searchTerm === productName) {
                setInfoMessage("Product found!");
                break;
            } else {
                setInfoMessage("Product not found!")
            }
        }
    }

    return (
            <>
                { Object.entries(products).map( ([phone, price]) => {
                    return <p key={ phone }>{ phone }, price: ${ price } with tax: { CalculateTax(price, props.tax) }</p>
                }) }

                <button onClick={ (e) => setProducts({}) }>Delete Products</button>

                <div>
                    <p>{ infoMessage }</p>
                </div>

                <div>
                    <input onInput={ search } type="text" placeholder="Enter a product name for searching"/>
                </div>
                
                <div>
                    <input onInput={ (e) => setNewProductName(e.target.value)} type="text" placeholder="Enter a product name"/>
                    <input onInput={ (e) => setNewProductPrice(e.target.value)} type="text" placeholder="Enter a product price"/>
                    <button onClick={ addProduct }>Add new product</button>
                </div>
            </>
        )
}

function CalculateTax(price, tax) {
    return price + (price * (tax / 100))
}

export default Products;