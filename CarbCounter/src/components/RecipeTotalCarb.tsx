interface Props {
    totalCarbs: number;
}

const RecipeTotalCarb = ({ totalCarbs }: Props) => {
    return (
        <div
            className="card mt-3"
            style={{
                width: "auto",
                height: "80px",
            }}
        >
            <div className="card-body d-flex justify-content-between align-items-center">
                <div>
                    <b>Total Carbs</b>
                </div>
                <h2>{totalCarbs}g</h2>
            </div>
        </div>
    );
};

export default RecipeTotalCarb;
