import ExitBtn from "./ExitBtn";

const Header = ({ onLogout }: { onLogout: () => void }) => {
    return (
        <div className="header">
            <ExitBtn onClick={onLogout} />
        </div>
    );
};

export default Header;