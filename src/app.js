import React from "react";
import ReactDOM from "react-dom/client";
import Body from "./Components/Body"
import { Header } from "./Components/Header";
import Footer from "./Components/Footer";
import About from "./Components/About"
import Error from "./Components/Error"
import Contact from "./Components/Contact";
import RestaurantMenu from "./Components/RestaurantMenu";
import { createBrowserRouter, Outlet, RouterProvider } from "react-router-dom";



const Layout = () => {
    return (
        <>
            <Header />
            <Outlet />
            <Footer />
        </>
    )
}
// console.log(Layout);


const appRouting = createBrowserRouter([
    {
        path: "/",
        element: <Layout />,
        errorElement: <Error />,
        children: [
            {
                path: "/",
                element: <Body />
            }, {
                path: "/about",
                element: <About />
            },
            {
                path: "/contactus",
                element: <Contact />
            }, {
                path: "/restaurant/:restId",
                element: <RestaurantMenu />
            },
        ],

    },


]);


const root = ReactDOM.createRoot(document.getElementById("container"));
// console.log(root);

// root.render(data)
root.render(<RouterProvider router={appRouting} />)
// root.render(heading2);