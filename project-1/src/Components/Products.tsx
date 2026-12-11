import React from "react";
import { useState } from "react";

interface ProductInterface {
    [key: string]: number
}

function Products(props) {

    let [products, setProducts] = useState({
        'iPhone 14': 1000,
        'iPhone 15': 1250,
        'Samsung S23 Ultra': 1100
    });

    return (
            <>
                { Object.entries(products).map( ([phone, price]: [string, number]) => {
                    return <p key={ phone }>{ phone }, price: ${ price } with tax: { CalculateTax(price, props.tax) }</p>
                }) }
            </>
        )
}

function CalculateTax(price:number, tax:number):number {
    return price + (price * (tax / 100))
}

export default Products;