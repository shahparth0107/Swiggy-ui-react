import { useEffect, useState } from "react";
import { restaurantlist } from "../config";
import { Restaurantcard } from "./Restaurantcard";
import { Link } from "react-router-dom";
import Shimmer from "./Shimmer";

const Body = () => {
    // let searchTxt = ""
    // let searchclick ;

    const filter = (searchTxt, restaurants) => {
        const filterData = restaurants.filter((restaurants) => restaurants?.name?.toLowerCase().includes(searchTxt.toLowerCase()))
        return filterData;
    }

    //only stores the searxhedd resturants in this local var
    const [searchRestro, setSearchRestro] = useState();
    // show all the restaurants in this local var
    const [restaurants, setRestaurants] = useState([]);
    //search the restro by user in the search bar
    const [searchTxt, setSearchText] = useState("");

    useEffect(() => {
        console.log("use effect entered");
        getRestaurants()

    }, [])

    async function getRestaurants() {
        // const data = await fetch("https://foodfire.onrender.com/api/restaurants?lat=21.1702401&lng=72.83106070000001&page_type=DESKTOP_WEB_LISTING");
        const data = await fetch("https://www.swiggy.com/dapi/restaurants/list/v5?lat=19.07480&lng=72.88560&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING")
        // const data = await fetch("https://www.swiggy.com/dapi/restaurants/list/v5?lat=22.296116&lng=73.216694&collection=83637&tags=layout_CCS_Burger&sortBy=&filters=&type=rcv2&offset=0&page_type=null")
        const json = await data.json();
        const cards = json?.data?.cards
        console.log(cards);




        // const restaurantCards = [
        //     ...new Map(
        //         json?.data?.cards
        //             ?.flatMap(card =>
        //                 card?.card?.card?.gridElements?.infoWithStyle?.restaurants || []
        //             )
        //             ?.map(r => [r.info.id, r.info])
        //     ).values()
        // ];

        const allRestaurants = [];

        json?.data?.cards?.forEach(card => {
            const restaurants =
                card?.card?.card?.gridElements?.infoWithStyle?.restaurants;

            if (restaurants) {
                allRestaurants.fill(...restaurants);
            }
        });

        const restaurantCards = [
            ...new Map(allRestaurants.map(r => [r.info.id, r.info])).values()
        ];



        console.log(restaurantCards);
        setRestaurants(restaurantCards);
        setSearchRestro(restaurantCards);
    }

    if (!restaurants) return null;

    if (searchRestro?.length === 0) {
        console.log("no rest");

        <h1>No match found</h1>
    }
    return restaurants.length === 0 ? (
        <Shimmer />
    ) :
        (
            <>
                <div className="search-rest">
                    <input
                        type="text"
                        className="search-input"
                        placeholder="search"
                        value={searchTxt}
                        onChange={(e) =>
                            setSearchText(e.target.value)} />
                    <button className="search-btn" onClick={() => {
                        const data = filter(searchTxt, restaurants)
                        setSearchRestro(data);
                    }}>Search</button> {searchTxt}
                </div>
                {/* <div className="restaurant-list" >
                    {
                        searchRestro.map((restaurant) => {
                            return <Restaurantcard {...restaurant} key={restaurant.id} />
                        })
                    }

                </div> */}
                <div className="restaurant-list">
                    {searchRestro.map((restaurant) => (
                        <Link
                            key={restaurant.id}
                            to={`/restaurant/${restaurant.id}`}
                            style={{ textDecoration: "none", color: "inherit" }}
                        >
                            <Restaurantcard {...restaurant} />
                        </Link>
                    ))}
                </div>
            </>
        );
}

export default Body;