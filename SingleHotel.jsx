import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom';


export default function SingleHotel() {
    const [data, setData] = useState({});

    const {id} = useParams()

    useEffect(() => {
        fetch("https://nodejs.sulla.hu/data/" +id)
            .then((res) => res.json())
            .then((data) => setData(data));
    }, []);


    return (
        <div class="card w-25" style={{ width: "18rem" }}>
            <img src="..." class="card-img-top" alt="..." />
            <div class="card-body">
                <h5 class="card-title">{data.name}</h5>
                <p class="card-text">Éjaszaka ára:{data.price} Ft</p>
                <Link to={"/"}>
                    <i class="bi bi-backspace-fill"></i>
                </Link>


            </div>
        </div>
    )
}
