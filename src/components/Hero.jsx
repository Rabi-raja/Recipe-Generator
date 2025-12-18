    import React from "react";
    import Slider from "react-slick";
    import heroone from '../assets/heroone.jpg'
    import herotwo from '../assets/herotwo.jpg'
    import herothree from '../assets/herothree.jpg'

    export default function AutoPlayingSlider() {
      const settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true, // Enable autoplay
        autoplaySpeed: 3000 // Set autoplay speed to 3 seconds (3000ms)
      };

      return (
        <Slider {...settings}>
           
          <div className="one">
            <img src={heroone} alt="Recipe App" />
            <div className="text1">
                <h1>WELCOME TO THE HOME OF RECIPIES</h1>
              
                <h3>Discover delicious recipes from around the world.</h3>
            </div>
           
          </div>
          <div className="two">
            <img src={herotwo} alt="Recipe App" />
             <div className="text2">
                <h1>Every recipe tells a story.</h1>
                <h2>First we eat, then we do everything else.</h2>
                 <h3>Explore new flavors every day.</h3>
            </div>
          </div>
          <div className="three">
             <img src={herothree} alt="Recipe App" />
             <div className="text3">
                <h1>Stressed spelled backwards is desserts.”</h1>
                <h2>Life is what you bake it.</h2>
               <h3>Your personal recipe finder.</h3>
            </div>
          </div>
        
        </Slider>
      );
    }