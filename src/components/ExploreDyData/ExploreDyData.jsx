import React from 'react'
import './ExploreDyData.css'

const exploreStyle = {
    border: '2px solid red',
    padding: '50px 100px',
    backgroundColor: 'aqua',
    margin: '10px'
}

function ExploreDyData(props){
    return(
        <div style={exploreStyle}>
            <h2>Explore Dynamic Data</h2>
            <h2>Name: {props.name}</h2>
            <h2>Age: {props.age}</h2>
            <h2>Profession: {props.profession}</h2>
        </div>
    )
}

export default ExploreDyData