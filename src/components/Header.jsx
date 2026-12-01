import { Link } from "react-router-dom";

function Header(){
    return(
        <nav className="navbar navbar-dark bg-dark">
            <div className="container">
                <Link className="navbar-brand" to ="/">
                    Shop Easy
                </Link>

                <div>
                    <Link className="text-white me-3" to="/">
                        Home
                    </Link>

                    <Link className="text-white" to="/about">
                        About
                    </Link>
                </div>

            </div>

        </nav>
    );
}

export default Header;

