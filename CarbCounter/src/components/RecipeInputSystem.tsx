import { useState } from "react";

interface Props {
    calcCarbs: (
        recipeName: string,
        ingredients: string,
        servings: number) => void;
}

const RecipeInputSystem = ({ calcCarbs }: Props) => {
    const [nameRecipe, setNameRecipe] = useState("");
    const [ingrediants, setIngrediants] = useState("");
    const [serving, setServing] = useState(0);


    return (
        <div className="container mt-4">
            <div className="mb-3">
                <label className="form-label"><b>Recipe Name</b></label>
                <input type="text"
                    className="form-control form-control-sm"
                    placeholder="Input Recipe Name"
                    onChange={(e) => setNameRecipe(e.target.value)}
                />
            </div>

            <div className="mb-3">
                <label className="form-label"><b>Serving Size</b></label>
                <input type="number"
                    className="form-control form-control-sm"
                    placeholder="Input Serving Size Number"
                    onChange={(e) => setServing(Number(e.target.value))}
                />
            </div>

            <div className="mb-3">
                <label className="form-label"><b>List Ingredients</b></label>
                <textarea
                    className="form-control form-control-sm"
                    placeholder="Input One Ingredient Per Line"
                    onChange={(e) => setIngrediants(e.target.value)}
                />
            </div>

            <div>
                <button className="btn btn-success" onClick={() => calcCarbs(nameRecipe, ingrediants, serving)}>Get Carbs Per Serving</button>
            </div>
        </div>
    );
};

export default RecipeInputSystem;