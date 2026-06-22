import RecipeDetails from "../../../assets/Reciples/ReciplesInfo";
import RecipesList from "../../../assets/Reciples/ReciplesList";
import BookInfo from "../../BookInfo";
import BookList from "../../BooksList";
import { bookinfo, booklist, recipeDetails,  recipelist, } from "../path";



export const Navigator =[
 {
  path : booklist,
  element : <BookList/>
 },
 {
  path : bookinfo,
  element : <BookInfo/>

 },

  {
  path : recipelist,
  element : <RecipesList/>
 },
  {
  path : recipeDetails,
  element : <RecipeDetails/>
 },
 
 
 


]