const RenderCustomBarLabel = ({ x, y, width, value }) => {
    return (
        <text x={x + width / 2} y={y} fill="#666" textAnchor="middle" dy={-6}>
            {`value: ${value}`}
        </text>
    );
};

export default RenderCustomBarLabel