
import './App.css';
import { useRef, useState } from 'react';
import Header from './components/header';
import { useEffect } from 'react';
import axios from 'axios'
import PostData from './components/PostData';
import GetData from './components/GetData';
 import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Hero from './components/Hero.jsx'
import GreenChili from './components/chiili.jsx';
import JumpingImages from './components/footer.jsx'


function App() {
 



const [selectCategory, setselectedCategory] = useState("");
const [recipe, setRecipe] = useState([]);
const[ categories, setCategories] = useState([]);
const [searchByName, setSearchByName] = useState("");
const [searchRecipe, setSearchRecipe] = useState([]);
const [ingredient1, setIngredient1] = useState();
const [ingredient2, setIngredient2] = useState();
const [ingredient3, setIngredient3] = useState();
const [randomRec, setRandomRec] = useState();

const [time, setTime] = useState(2400);
const[timer, setTimerRunning] = useState(false);
const [pausetime, setPauseTime] = useState();
const [showBtn, setShowBtn] = useState();
const [audio, setAudio] = useState() ;


const fetchData = async () => {
        try {
            axios.get('https://www.themealdb.com/api/json/v1/1/categories.php')
                .then(function (response) {
                    // handle success

                    setCategories(response.data.categories)
                })
                .catch(function (error) {
                    // handle error
                    console.log(error);
                })
                .finally(function () {
                    // always executed
                });
        } catch (error) {
            console.error('Error fetching data:', error);
        }
console.log(categories)
    };

        useEffect (() =>
{
    fetchData();
},[]
)
  const filteredData = categories.filter((items)=>
  {
if(selectCategory === "")
{
   return false;
}
else

  return (items.strCategory) === selectCategory 

})


const fetcRecipeData = async () => {
        try {
            axios.get(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${selectCategory}`)

                .then(function (response) {
                    // handle success

                    setRecipe(response.data.meals)
                   
                })
                
                .catch(function (error) {
                    // handle error
                    console.log(error);
                })
                .finally(function () {
                    // always executed
                });
        } catch (error) {
            console.error('Error fetching data:', error);
        }
      
    }

       useEffect (() =>
{
    fetcRecipeData();
},[selectCategory]


 )

        const filteredEachRecipe = async () => {

            if(!searchByName || searchByName.trim() === "")
     {
        alert("Please enter name")
        return
    }
    else
        try {
    const response =await axios.get(`https://www.themealdb.com/api/json/v1/1/search.php?s=${searchByName}`)
                  
if(!response.data.meals)
{
    alert("Meal not found")
setSearchRecipe([]);
                }
else
                    {
                        setSearchRecipe(response.data.meals);
                   
                }
                
        }  
               
        catch (error) {
            console.error('Error fetching data:', error);
            alert("Something went wrong. Please try again.");
        }
    }

    const generateRec = async () => {
  if (!ingredient1 || !ingredient2 || !ingredient3) {
    alert("Please enter all three ingredients");
    return;
  }

  try {
    // Fetch meals that contain the first ingredient
    const response = await axios.get(
      `https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredient1}`
    );

    if (!response.data.meals) {
      alert("No meals found with this ingredient");
      setSearchRecipe([]);
      return;
    }

    const filteredMeals = [];

    for (let meal of response.data.meals) {
      const detailRes = await axios.get(
        `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${meal.idMeal}`
      );

      const fullMeal = detailRes.data.meals[0];

      const ingredients = [];
      for (let i = 1; i <= 20; i++) {
        const ing = fullMeal["strIngredient" + i];
        if (ing && ing.trim() !== "") {
          ingredients.push(ing.toLowerCase().trim());
        }
      }

      if (
        ingredients.includes(ingredient1.toLowerCase().trim()) &&
        ingredients.includes(ingredient2.toLowerCase().trim()) &&
        ingredients.includes(ingredient3.toLowerCase().trim())
      ) {
        filteredMeals.push(fullMeal);
      }
    }

    if (filteredMeals.length === 0) {
      alert("No meals found with these ingredients");
      setSearchRecipe([]);
    } else {
      setSearchRecipe(filteredMeals);
    }

  } catch (error) {
    console.error(error);
    alert("Something went wrong. Please try again.");
  }
};

const RandomMeal = async() =>
{
 
        try {
            axios.get(`https://www.themealdb.com/api/json/v1/1/random.php`)

                .then(function (response) {
                    // handle success

                    setRandomRec(response.data.meals)
                   
                })
                
                .catch(function (error) {
                    // handle error
                    console.log(error);
                })
                .finally(function () {
                    // always executed
                });
        } catch (error) {
            console.error('Error fetching data:', error);
        }
      
    }




const internalref = useRef();
const timearray = [
  { time: 2340, message: "39 minutes left! Stay focused" },   // 39 * 60
  { time: 2390, message: "Lets cook something delicious!" },   // 40 * 60
  { time: 1800, message: "Plenty of time, keep it steady" },   // 30 * 60
  { time: 1500, message: "Enjoy the process, good food takes time." }, // 25 * 60
  { time: 1320, message: "Stay sharp, your masterpiece begins now!" }, // 22 * 60
  { time: 1200, message: "Smells amazing already, right?" },   // 20 * 60
  { time: 900, message: "Halfway there! 👨‍🍳" },               // 15 * 60
  { time: 600, message: "Only 10 minutes left, hurry up! ⚡" }, // 10 * 60
  { time: 420, message: "Final touches make the magic ✨" },    // 7 * 60
  { time: 300, message: "Almost done, plating time soon!" },   // 5 * 60
  { time: 180, message: "5 minutes left—taste and adjust spices 🧂" }, // 3 * 60
  { time: 0, message: "Ding! Your recipe is ready. Great job, chef 👏 Enjoy your meal!" }
];

      function speakMessage(msg) {
  const utterance = new SpeechSynthesisUtterance(msg);
  speechSynthesis.speak(utterance);
      }
const Timerfunction = () => {
  if (!timer) {
    internalref.current = setInterval(() => {
      setTime(time => {
        // Stop timer at 0
        if (time <= 0) {
          clearInterval(internalref.current);
          setTimerRunning(false);
          return 0;
        }

    
        timearray.forEach(timing => {
          if (timing.time === time) {
            speakMessage(timing.message);
          }
        });

       
        return time - 1;
      });
    }, 1000); 

    setTimerRunning(true);
  }
};


const pauseTime = (() =>
{
  if(timer)
  {
    const pause = clearInterval(internalref.current);
    setTimerRunning(false)
// setPauseTime(pause)
  }
})
const clearTime = (() =>
{
  
  clearInterval(internalref.current)
  setTime(0)
 setTimerRunning(false)
  
 
}
)
return (
    <div className="App">
      <Header />
      <Hero />
      <JumpingImages />
      
<div className="dropdown">
    <select name="categories" id="categories" 
    value={selectCategory} onChange={(e) => setselectedCategory(e.target.value)}>
  <option value="">Select a Category</option>
       {categories.map((cat) =>
       (
      <option key = {cat.idCategory} value={cat.strCategory}> {cat.strCategory}</option> 
       )
)}
    </select>
</div>


 
    {filteredData && filteredData.map((items, key) =>
   (
<div key= {items.idCategory} className="Categories">
<p className='cTitle'>{items.strMeal}</p>
<p className='desc'>{items.strCategoryDescription}</p>
<img src={items.strCategoryThumb} alt="" />

 </div> 

    )

     )}


<div className="recipegrid">
{recipe && recipe?.map((recipies) =>
(

    <div key={recipies.idMeal} className="recipies">

<img src={recipies.strMealThumb} alt="Recipe" />
<p>{recipies.strMeal}</p>

</div>

)
)
}
</div>

<div className="searchInp">
<input type="text" name="searchByName" id="searchByName" placeholder='Select Recipe'
value={searchByName} onChange={(e) => setSearchByName(e.target.value)}/>
<div className="searchBtn">
    <button  onClick={filteredEachRecipe}>Search</button>
</div>



</div>

<div className="threeIng">
    <div className="ing1">
<input type="text" name="ingredient1" id="ingredient1" placeholder='Enter first Ingredient' value={ingredient1}
onChange={(e) =>setIngredient1(e.target.value)} />
</div>
 <div className="ing2">
<input type="text" name="ingredient2" id="ingredient2" placeholder='Enter second Ingredient' value={ingredient2}
onChange={(e) =>setIngredient2(e.target.value)} />
</div>
 <div className="ing3">
<input type="text" name="ingredient3" id="ingredient3" placeholder='Enter third Ingredient' value={ingredient3}
onChange={(e) =>setIngredient3(e.target.value)} />
</div>
</div>
<div className="ingBtn">
<button onClick={generateRec}> Search</button>
</div>


{searchRecipe && searchRecipe?.map ( (products) => {
  // build ingredient list before returning JSX
  const ingredientsList = [];
  for (let i = 1; i <= 20; i++) {
    const ingredient = products["strIngredient" + i];
    const measure = products["strMeasure" + i];

 if (ingredient && ingredient.trim() !== "") {
      ingredientsList.push(`${ingredient} ${measure || ""}`); 
    }
  }





  return (
    <div key={products.idMeal} className="eachrecipe">
        <div className="leftright">
            <div className="left">
         <img src={products.strMealThumb} alt={products.strMeal} />
      </div>
        <div className="right">
      <p className='tit'>{products.strMeal}</p>
      <p>{products.strMealAlternate}</p>
      <p>{products.strCategory}</p>
      <p>{products.strArea}</p>
      </div>
      
      </div>
      <p>{products.strInstructions}</p>
      
      <p>{products.strTags}</p>
      
<div className="ing">
      <ul>
        <h2>Ingredients 🟢 🟡 🔴 </h2>
        {ingredientsList.map((ingList, index) => (
          <li key={index}>🥕{ingList}</li>
        ))}
      </ul>
      </div>

<a href={products.strYoutube} target='blank' rel="noopener noreferrer">Watch Recipe on YouTube</a>
    </div>
  );
})}




{randomRec && randomRec?.map((random) => {
  const ingredientsList = [];
  for (let i = 1; i <= 20; i++) {
    const ingredient = random["strIngredient" + i];
    const measure = random["strMeasure" + i];

    if (ingredient && ingredient.trim() !== "") {
      ingredientsList.push(`${ingredient} ${measure || ""}`);
    }
  }

  return (
    <div key={random.idMeal} className="eachrecipe">
      <div className="leftright">
        <div className="left">
          <img src={random.strMealThumb} alt={random.strMeal} />
        </div>
        <div className="right">
          <p className="tit">{random.strMeal}</p>
          <p>{random.strMealAlternate}</p>
          <p>{random.strCategory}</p>
          <p>{random.strArea}</p>
        </div>
      </div>

      {/* Move instructions, tags, ingredients OUTSIDE leftright */}
      <p>{random.strInstructions}</p>
      <p>{random.strTags}</p>

      <div className="ing">
        <ul>
          <h2>Ingredients 🟢 🟡 🔴</h2>
          {ingredientsList.map((ingList, index) => (
            <li key={index}>🥕 {ingList}</li>
          ))}
        </ul>
      </div>

      <a
        href={random.strYoutube}
        target="_blank"
        rel="noopener noreferrer"
      >
        Watch Recipe on YouTube
      </a>
    </div>
  );
})}

<div className="randomMeal">
  <button onClick= {()=>{RandomMeal(); setShowBtn(!showBtn)}}>Get Recipe Of The Day</button>
{
showBtn? (
<div className='showTime'>
  



<div className="tim">
 {Math.floor(time /60). toString().padStart(2, "0")}:
          {(time % 60).toString().padStart(2, "0")}
          <div className="timeBtn">
  <button className='start' onClick={Timerfunction}>Start</button>
  <button className='pause' onClick={() => pauseTime()}>Pause</button>
  <button className='clear' onClick={clearTime}>Reset</button>
</div>
 
</div>
</div>

) : ''
}
</div>
<GreenChili />
<PostData />

      </div>
   
  );
}

export default App;
