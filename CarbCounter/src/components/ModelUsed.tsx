interface Props {
    model: string;
}

const ModelUsed = ({ model }: Props) => {
    return (
        <div
            className="card mt-3"
            style={{
                width: "475px",
                height: "80px",
            }}
        >
            <div className="card-body d-flex justify-content-between align-items-center">
                <b>Model Used: {model}</b>
            </div>
        </div>
    );
};

export default ModelUsed;
