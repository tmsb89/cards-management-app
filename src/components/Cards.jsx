import React from 'react'

const Cards = (props) => {
    return (
        <div className='main-cards'>
            <img className="card-img" src={props.elem.userImage} />
            <h1 className='card-name'>{props.elem.userName}</h1>
            <h5 className='card-role'>{props.elem.userRole}</h5>
            <p className='card-desc'>{props.elem.userDesc}</p>

            <button onClick={() => {
                props.dltHandler(props.idx);
            }} className='card-button'>Remove</button>
        </div>
    )
}

export default Cards
