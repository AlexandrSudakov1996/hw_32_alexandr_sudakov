const ExitBtn = ({ onClick }: { onClick: () => void }) => {
    return (
        <button className="exit-btn" onClick={onClick}>
            Exit
        </button>
    );
};

export default ExitBtn;