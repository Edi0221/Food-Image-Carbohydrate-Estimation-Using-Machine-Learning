import { useState } from "react";

interface Props {
  foodName: string;
  carbs: number;
  confidence: number;
}

const FoodDetected = ({ foodName, carbs, confidence }: Props) => {
  const [status, setStatus] = useState("");
  const [Food, setFood] = useState("");

  if (status === "accept") {
    return (
      <li
        className="list-group-item d-flex justify-content-between align-items-center mt-2"
        style={{
          backgroundColor: "#acd8a7"
        }}
      >
        <div>
          <b>{foodName}</b>
        </div>
        <div>
          <span className="me-3"><b>{carbs}g carbs</b></span>
        </div>
      </li>
    );
  }

  if (status === "reject") {
    return (
      <li
        className="list-group-item d-flex justify-content-between align-items-center mt-2"
        style={{
          backgroundColor: "#cd5c5c"
        }}
      >
        <div>
          <b>{foodName}</b>
          <input type="text" className="form-control form-control-sm"
            placeholder="Input Correct Food Name"
            onChange={(e) => setFood(e.target.value)} onKeyDown={(e) => {
              if (e.key === "Enter") {
                setStatus("fixed");
              }
            }} />
        </div>
        <div>
          <span className="me-3"><b>{carbs}g carbs</b></span>
        </div>
      </li>
    );
  }

  if (status === "fixed") {
    return (
      <li
        className="list-group-item d-flex justify-content-between align-items-center mt-2"
        style={{
          backgroundColor: "#acd8a7"
        }}
      >
        <div>
          <b>{Food}</b>
          <span className="text-muted ms-2">Corrected from {foodName}</span>
        </div>
        <div>
          <span className="me-3"><b>Fixing Model</b></span>
        </div>
      </li>
    );
  }

  return (
    <li
      className="list-group-item d-flex justify-content-between align-items-center mt-2"
      style={{
        width: "auto",
        height: "80px",
      }}
    >
      <div>
        <b>{foodName}</b>
        <span className="text-muted ms-2">
          (Confidence: {Math.round(confidence * 100)}%)
        </span>
      </div>
      <div>
        <span className="me-3">{carbs}g carbs</span>
        <button className="btn btn-success btn-sm me-1" onClick={() => setStatus("accept")}>Accept</button>
        <button className="btn btn-danger btn-sm me-1" onClick={() => setStatus("reject")}>Reject</button>
      </div>
    </li>
  );
};

export default FoodDetected;
