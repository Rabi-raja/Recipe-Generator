import React, { useEffect, useState } from 'react'
import axios from 'axios';

import { FaStar } from "react-icons/fa";

const PostData = () => {

const [title, setTitle] = useState("");
const [body, setBody] = useState("");
const [image, setImage] = useState("");
const [category, setCategory] = useState("");
const [ingredients, setIngredients] = useState("");
const [steps, setSteps] = useState("");
// const [star, setStar] = useState();
const [rating, setRating] = useState([]);
const [Average, setAverage] = useState(0);




const handlSubmit = async (e) =>{


  e.preventDefault(); 
  const ingredientsArray = ingredients.split("\n");

if(title === "" || image === "" || category === ""|| ingredients === ""|| steps === "" )
{
    alert("Please enter all fields")
}
else
     axios.post('https://jsonplaceholder.typicode.com/posts', {
    
            title: title,
            body: {
              Image : image,
              category : category,
              ingredients:  ingredientsArray,
              steps:steps
            },
            userId: 111,
        })
            .then(function (response) {
                console.log(response, 'res');
            })
            .catch(function (error) {
                console.log(error);
            });
    }
    const starNumber = [1,2,3,4,5]
    useEffect(() => {
  let Ave = 0;
  let sum = 0;
for( let i = 0; i<rating.length; i++)
{

sum = sum + rating[i]
Ave = (sum/ rating.length);



}
setAverage(Ave);
},[rating] )

    const handleStar = ((starValue)=>
    {


setRating (prev => [...prev, starValue]);
    })

const IngredientsArr= ingredients.split("\n")



  return (
    
    <div className='recipeForm'>
      <div className="form">
        <form onSubmit={handlSubmit}>
        <h1>From Your Kitchen to Everyone 🥘</h1>    
<input className='title' type="text" name="title" id="title"
 value={title} onChange={(e) => setTitle(e.target.value)} placeholder='Recipe Name' />
<br></br>

{/* <textarea className='body' name="body" id="body"
 value={body} onChange={(e) => setBody(e.target.value)} /> */}
 <input className='imageInp' type="text" name="image" id="imageRec" placeholder='Enter Image URL'
 value={image} onChange={(e) => setImage(e.target.value)} />
<br></br>
<input className='categoryInp' type="text" name="category" id="categoryInp" placeholder='Category'
 value={category} onChange={(e) => setCategory(e.target.value)} />
<br></br>
 <textarea className='ingredientsInp' name="ingredientsInp" id="ingredientsInp" placeholder='Ingredients'
 value={ingredients} onChange={(e) => setIngredients(e.target.value)} /> 
 
<br></br>
 <textarea className='stepsInp' name="stepsInp" id="stepsInp" placeholder='Steps of Recipe'
 value={steps} onChange={(e) => setSteps(e.target.value)} /> 
<br></br>
 <button className='subBtn' type="submit">Submit</button>

</form>
</div>
<div className="showUserRec">
<h1>Recipe Name:{title}</h1>
<h2>Category:{category}</h2>
<div className="userImg">
  
{image &&  <img src={image} alt= "Recipe" />}
  <div className="ingreArr">
<ul>
{IngredientsArr && IngredientsArr?.map((ingArr, index)=>
  (
    
  <div className='ingreArr' key= {index}>Ingredient:{ingArr}</div>
  
  )
)}
</ul>
</div>
   <p> Steps: {steps}</p>
</div>
<div className="starContainer">
 <div className="outlineStar">
  <FaStar color="#ccc" size={40} />
  <FaStar color="#ccc" size={40} />
  <FaStar color="#ccc" size={40} />
  <FaStar color="#ccc" size={40} />
  <FaStar color="#ccc" size={40} />
</div>

<div
  className="filledStar"
  style={{ width: `${(Average / 5) * 100}%` }}
>
  <FaStar color="#FFA500" size={40} />
  <FaStar color="#FFA500" size={40} />
  <FaStar color="#FFA500" size={40} />
  <FaStar color="#FFA500" size={40} />
  <FaStar color="#FFA500" size={40} />
</div>



<div className="starButton">
  {starNumber .map ((starValue)=>
  (
    <button onClick ={()=>handleStar(starValue)}></button>
  ))}
  
</div>


 </div>
 <p>Average Rating: {Average}</p>
</div>
    </div>
   

  
  )
}

export default PostData;