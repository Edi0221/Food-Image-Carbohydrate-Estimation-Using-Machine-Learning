import { useNavigate } from "react-router-dom";

const Headers = () => {
  const navigate = useNavigate();

  return (
    <nav className="navbar navbar-dark bg-dark">
      <span className="navbar-brand mb-0 h1 ms-2">Photo Input System</span>
      <div>
        <button className="btn btn-outline-light me-2" onClick={() => navigate("/recipeInp")}>Recipe Input System</button>
      </div>
    </nav>
  );
};

export default Headers;
