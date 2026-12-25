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
            <div>
                <div className="d-flex justify-content-center">
                    { Object.entries(products).map( ([phone, price]) => {
                        return (
                                <div className="m-2">
                                    <h3>{ phone }</h3>
                                    <p>${ CalculateTax(price, props.tax) }</p>
                                </div>
                            );
                    }) }
                </div>

                <div>
                    <button className="btn btn-danger" onClick={ (e) => setProducts({}) }>Delete Products</button>

                </div>

                <div>
                    <p className="d-flex justify-content-center">{ infoMessage }</p>
                </div>

                <div>
                    <input className="form-control" onInput={ search } type="text" placeholder="Enter a product name for searching"/>
                </div>
                
                <div>
                    <h3>Adding the products</h3>
                    <div className="mt-2">
                        <input className="form-control" onInput={ (e) => setNewProductName(e.target.value)} type="text" placeholder="Enter a product name"/>
                    </div>

                    <div className="mt-2">
                        <input className="form-control" onInput={ (e) => setNewProductPrice(e.target.value)} type="text" placeholder="Enter a product price"/>
                    </div>

                    <div>
                        <button className="btn btn-primary mt-2" onClick={ addProduct }>Add new product</button>
                    </div>
                </div>
            </div>
        )
}

function CalculateTax(price, tax) {
    return price + (price * (tax / 100))
}

export default Products;