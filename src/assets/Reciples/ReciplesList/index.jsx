import { useEffect, useState } from "react";
import Card from "../../../component/Card";
import { Link } from "react-router-dom";

const RecipesList = () => {
  const [recipes, setRecipes] = useState([]);

  useEffect(() => {
    const fetchingAllReciples = async () => {
      try {
        const response = await fetch("https://dummyjson.com/recipes");

        if (!response.ok) {
          throw new Error("Something went wrong");
        }

        const data = await response.json();
        console.log("API result:", data);

        
        setRecipes(data.recipes);
      } catch (error) {
        console.log("error", error);
      }
    };

     fetchingAllReciples();
  }, []);

  return (
    <div className="bg-gray-400 text-white min-h-screen">
      <h1 className="text-5xl text-center mb-4 text-black font-exrabold">Recipes List</h1>

        
     
      <div className="grid-col-1 md:grid grid-cols-3 gap-4 p-4  lg:grid-cols-4 ">
        {recipes.map((recipe) => (
          <Link key={recipe.id} to={`/recipe/${recipe.id}`}>
          <Card key={recipe.id} image={recipe.image} name={recipe.name} />
          </Link>
        ))}
      </div>
       
    </div>
  );
};

export default RecipesList;
