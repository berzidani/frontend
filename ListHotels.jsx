import React from 'react'
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';


export default function ListHotels() {
    const [data, setData] = useState(null);

    useEffect(() => {
        fetch("https://nodejs.sulla.hu/data")
            .then((res) => res.json())
            .then((data) => setData(data));
    }, []);

    return (
        <div className='row'>
            {data &&
                data.map((item) => {
                    return (
                        <div class="card w-25" style={{width: "18rem"}}>
                            <img src="https://pbs.twimg.com/media/GPCn-RTbEAAmxSe.jpg" class="card-img-top" alt="..."/>
                                <div class="card-body">
                                    <h5 class="card-title">{item.name}</h5>
                                    <p class="card-text">Éjaszaka ára:{item.price} Ft</p>
                                    <Link to={"/szallas/" + item.id}>
                                    <i class="bi bi-info-circle-fill"></i>
                                    </Link>
                                    
                                    
                                </div>
                        </div>
                       
                    )
                })}
        </div>
    );
}
