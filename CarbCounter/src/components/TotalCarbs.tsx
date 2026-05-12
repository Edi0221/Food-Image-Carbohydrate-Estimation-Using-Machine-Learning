interface Props {
  totalCarbs: number;
  NumOfItems: number;
}

const TotalCarbs = ({ totalCarbs, NumOfItems }: Props) => {
  return (
    <div
      className="card mt-3"
      style={{
        width: "1000px",
        height: "80px",
      }}
    >
      <div className="card-body d-flex justify-content-between align-items-center">
        <div>
          <b>Total Carbs</b>
          <br />
          <span className="text-muted">Food Amount Detected {NumOfItems}</span>
        </div>
        <h2>{totalCarbs}g</h2>
      </div>
    </div>
  );
};

export default TotalCarbs;
