import { Link, NavLink } from "react-router-dom";

function Navbar() {
    return (
        <nav className="flex items-center justify-between px-10 py-5 bg-gray-900 text-white">

            <Link to="/" className="text-xl font-bold">
                MERN Auth
            </Link>

            <div className="flex gap-6">

                <NavLink to="/">
                    Home
                </NavLink>

                <NavLink to="/login">
                    Login
                </NavLink>

                <NavLink to="/register">
                    Register
                </NavLink>

            </div>

        </nav>
    );
}

export default Navbar;