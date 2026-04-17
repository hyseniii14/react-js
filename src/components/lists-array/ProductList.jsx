import React from 'react'

function ProductList() {
    return (
        <div className="card">
            <h3>{product.title}</h3>
            <p>{product.desc}</p>

            <button onClick={() => onLike(product)}>Like</button>
        </div>


    )
    import { useState } from "react";
    import ProductList from "./ProductList";

    function App() {
        const products = [
            {
                id: 1,
                title: "Phone",
                desc: "nice phone",
            },
            {
                id: 2,
                title: "Laptop",
                desc: "cool laptop",
            },
            {
                id: 3,
                title: "Mouse",
                desc: "nice ",
            }
        ];
        const [liked, setliked] = useState([]);

    }
}

export default ProductList;