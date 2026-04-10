import React, { useState } from 'react'

function ObjectList() {
    const [students, setStudents] = useState([
        {
            id: 1,
            firstName: "erina",
            LastName: "Hyseni",

        },
        {
            id: 2,
            firstName: "erina",
            LastName: "Hyseni",
        },
        {
            id: 3,
            firstName: "erina",
            LastName: "Hyseni",
        },

    ])
    console.log(students);
    const [show, setShow] = useState(true)
    const [isLineThrough, setIsLineThrought] = useState(false)
    console.log(students);

    return (

        <div>
            <ul>
                {
                    show && students.map(student => (
                        <li>{student.firstName}</li>
                    ))
                }
            </ul>
        </div>
    )

}

export default ObjectList;