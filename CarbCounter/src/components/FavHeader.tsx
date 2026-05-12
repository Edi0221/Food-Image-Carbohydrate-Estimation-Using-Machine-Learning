import { useNavigate } from "react-router-dom";

const FavHeader = () => {
  const navigate = useNavigate();
  const refreshIt = () => {
    navigate(0);
  };

  return (
    <nav className="navbar navbar-dark bg-dark">
      <span className="navbar-brand mb-0 h1 ms-2">Saved Recipes</span>
      <div>
        <button
          className="btn btn-outline-light me-2"
          onClick={() => navigate("/recipeInp")}
        >
          Recipe Input System
        </button>
      </div>
    </nav>
  );
};

export default FavHeader;
