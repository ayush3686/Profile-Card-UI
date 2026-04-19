import React from 'react'

const Card = (props) => {
  return (
    <div className='parent'>
      <div className="card">
        <div className="top">
            <button>available</button>
            <h3>{props.pay}</h3>            
        </div>
        <div className="image">
            <img src={props.profile} alt="" />
        </div>
        <div className="center">
            <h2>{props.name}</h2>
            <h4>{props.post}</h4>
            <h3>Epic Coder</h3>
        </div>
        <div className='tag'>
            <button>{props.tag1}</button>
            <button>{props.tag2}</button>
            <button>{props.tag3}</button>
            <button id='btn'>{props.tag4}</button>
        </div>
        <div className="bottom">
            <p>{props.info}</p>
        </div>
        <div className="bottom2">
            <button>View Profile</button>
        </div>
      </div>
    </div>
  )
}

export default Card
