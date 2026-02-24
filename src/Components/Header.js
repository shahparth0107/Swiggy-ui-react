import { useState } from "react";
// import Logo from '../public/applogo.webp'
import { Link } from "react-router-dom";

//Default export
const Title = () => {
    // console.log("img url" + Logo);
    // console.log(typeof Logo);

    return (
        <a href="/">
            <img
                src="https://kajabi-storefronts-production.kajabi-cdn.com/kajabi-storefronts-production/file-uploads/blogs/2147704672/images/1adf4-eba4-a33c-774a-0c8b431df6f4_Food-Ordering-App-iOS-System-Design.png"
                // src={Logo}
                className="logo"
                alt="logo"
            />

        </a>
    )
}

const loggedInUser = () => {
    //api to check the authentication 
    return true;
}
//named export 
export const Header = () => {

    const [isLoggenin, setIsLoggedin] = useState()
    return (
        <div className="header">
            <Title />
            <div className="nav-list">

                <ul>
                    <Link to="/">
                        <li>Home</li>
                    </Link>
                    <Link to="/about">
                        <li>About us</li>
                    </Link>
                    <Link to="/contactus">
                        <li>ContactUs</li>
                    </Link>
                    <li>Cart</li>

                </ul>
            </div>
            {isLoggenin ? (
                <button onClick={() => setIsLoggedin(false)}>Logout </button>

            ) : (
                <button onClick={() => setIsLoggedin(true)}>Login</button>
            )


                // (loggedInUser() ? <button>Login</button> :             <button>Logout</button>)

            }

        </div>
    );
}



export default Title;