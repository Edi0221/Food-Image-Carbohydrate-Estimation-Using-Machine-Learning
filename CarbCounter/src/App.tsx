import Headers from "./components/Headers";
import UploadThePhoto from "./components/UploadThePhoto";
import FoodDetected from "./components/FoodDetected";
import TotalCarbs from "./components/TotalCarbs";
import RecipeHeader from "./components/RecipeHeader";
import FavHeader from "./components/FavHeader";
import RecipeInputSystem from "./components/RecipeInputSystem";
import RecipeTotalCarb from "./components/RecipeTotalCarb";
import ModelUsed from "./components/ModelUsed";
import { useState } from "react";
import { BrowserRouter, Routes, Route, data } from "react-router-dom";
import "./App.css";

function App() {
  const [items, setItems] = useState([] as any[]);
  const [recipeCarbs, setRecipeCarbs] = useState(0);
  const [modelUsed, setModelUsed] = useState("");

  const ImageUploading = (file: File) => {
    setItems([]);
    const formData = new FormData();
    formData.append("file", file);

    fetch("http://localhost:8000/analyzeImage", {
      method: "POST",
      body: formData,
    })
      .then((res) => res.json())
      .then((data) => {
        setItems(data.items);
        setModelUsed(data.modelUsed);
      });
  };

  const recipeUploading = (
    recipeName: string,
    ingredients: string,
    servings: number,
  ) => {
    console.log("Sending:", recipeName, ingredients, servings);

    fetch("http://localhost:8000/analyzeRecipe", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        servings: servings,
        ingredients: ingredients,
        recipeName: recipeName,
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        setRecipeCarbs(data.carbs);
      });
  };

  let totalCarbSum = 0;
  for (let i = 0; i < items.length; i++) {
    totalCarbSum = totalCarbSum + items[i].carbs;
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <div>
              <Headers />
              <div className="d-flex ms-2">
                <UploadThePhoto onUpload={ImageUploading} />
                <div className="ms-3">
                  <ul className="list-group">
                    {items.map((item, index) => (
                      <FoodDetected
                        key={index}
                        foodName={item.foodName}
                        carbs={item.carbs}
                        confidence={item.confidence}
                      />
                    ))}
                  </ul>
                  <TotalCarbs
                    totalCarbs={totalCarbSum}
                    NumOfItems={items.length}
                  />
                </div>
              </div>
              <div className="ms-2">
                <ModelUsed model={modelUsed} />
              </div>
            </div>
          }
        />
        <Route
          path="/recipeInp"
          element={
            <div>
              <RecipeHeader />
              <div className="d-flex ms-2">
                <RecipeInputSystem calcCarbs={recipeUploading} />
              </div>
              <div className="container mt-3">
                <RecipeTotalCarb totalCarbs={recipeCarbs} />
              </div>
            </div>
          }
        />
        <Route
          path="/recipeFav"
          element={
            <div>
              <FavHeader />
            </div>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
