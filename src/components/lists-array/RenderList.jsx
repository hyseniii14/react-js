import React from "react";

function RenderList() {
    const sports = ["football", "basket", "golf"];
    const numbers = [12, 14, 16,20];
    return (
        <div>
            <ul>
                {
                    sports.map((sport, index) => (
                        <li key={index}>{sport}</li>
                    ))
                }
            </ul>

            <ul>
                {
                    numbers.map((numbers, index) => (
                        <li key={index}>{numbers}</li>
                    )

                    )
                }
            </ul>
        </div>
    )
}

export default RenderList;