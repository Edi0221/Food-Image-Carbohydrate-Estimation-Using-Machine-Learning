import { useNavigate } from "react-router-dom";

const RecipeHeader = () => {
    const navigate = useNavigate();

    return (
        <nav className="navbar navbar-dark bg-dark">
            <span className="navbar-brand mb-0 h1 ms-2">Recipe Input System</span>
            <div>
                <button className="btn btn-outline-light me-2" onClick={() => navigate("/")}>Photo Input System</button>
                <button className="btn btn-outline-light me-2" onClick={() => navigate("/recipeFav")}>My Favorite Recipes</button>
            </div>
        </nav>
    );
};

export default RecipeHeader;
