import { Link } from "react-router-dom";

function LibraryMain() {
    return (
        <div>
            <h1>LIBRARY MANAGEMENT SYSTEM</h1>
            <p>Welcome to the Library Management System</p>

            <nav>
                <Link to="/dashboard" style={{ paddingRight: "20px", textDecoration: "none" }}>Dashboard</Link>
                <Link to="/" style={{ paddingRight: "20px", textDecoration: "none" }}>Login</Link>
                <Link to="/office" style={{ paddingRight: "20px", textDecoration: "none" }}>Office</Link>
            </nav>
        </div>
    );
}

export default LibraryMain;
