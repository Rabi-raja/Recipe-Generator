import tomato from '../assets/tomato.png'

import react from 'react'







import React from "react";

import chiili from '../assets/chiili.png'

const JumpingImages = () => {
  return (

    <div style={{
      display: 'flex',
      gap: '2rem',
      justifyContent: 'center',

      alignItems: 'center',
      marginTop: '2rem'
    }}>
      
     
      <img src={tomato} className="jump" alt="img3" />
    </div>
  );
}


export default JumpingImages;