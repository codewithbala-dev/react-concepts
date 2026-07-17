import { Link } from "react-router-dom";

function Navbar(){

    return(
    <nav className="navbar">
     <h2>Logo</h2>
     <div>
         <Link to={'home'}>Home</Link>
         <Link to={'about us'}>About</Link>
         <Link to={'contact us'}>Contact</Link>
         <Link to={'settings'}>Settings</Link>
    </div>
        <div>
            <button>Sign In</button>
            <button>Sign out</button>
        </div>

    </nav>

    )
}

export default Navbar;