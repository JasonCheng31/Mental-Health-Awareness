import { Link } from "react-router-dom";
function Header(){

    return(
        <div className="header-container">
            <div className="logo">
                <h1>MHA</h1>
            </div>
            <ul className="nav-links">
                <Link to="/"><button>Home</button></Link>
                <Link to="/About"><button>About</button></Link>
                <Link to="/Resource"><button>Resources</button></Link>
                <Link to="/Tips"><button>Tips</button></Link>
                <Link to="/Breathing"><button>Breathing Exercise</button></Link>
            </ul>
        </div>

    );
}

export default Header