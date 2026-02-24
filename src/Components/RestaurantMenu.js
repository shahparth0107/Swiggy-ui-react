import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import mockData from "../mockData.json";

const RestaurantMenu = () => {
  const { restId } = useParams();
  const [restaurant, setRestaurant] = useState(null);

  useEffect(() => {
    // STEP 1: extract restaurant list (Swiggy-like deep path)
    const restaurants =
      mockData?.data?.cards?.[2]?.card?.card?.gridElements
        ?.infoWithStyle?.restaurants;

    if (!restaurants) return;

    // STEP 2: find restaurant by ID from URL
    const matchedRestaurant = restaurants.find(
      (res) => res?.info?.id === restId
    );

    setRestaurant(matchedRestaurant);
  }, []);

  // loading / invalid ID handling
  if (!restaurant) {
    return <h2>Loading menu...</h2>;
  }

  // STEP 3: extract menu categories
  const menuCategories = restaurant?.info?.menu?.cards || [];
//   const address = restaurants?.info?.address;

  return (
    <>
      <h1>{restaurant.info.name}</h1>
      <h2>{restaurant.info.address}</h2>
    
      {/* STEP 4: loop categories */}
      {menuCategories.map((category, catIndex) => {
        const title = category?.card?.card?.title;

        
        
        const items = category?.card?.card?.itemCards || [];

        return (
          <div key={catIndex}>
            <h3>{title}</h3>

            {/* STEP 5: loop menu items */}
            <ul>
              {items.map((item, itemIndex) => {
                const info = item?.card?.info;

                return (
                  <li key={itemIndex}>
                    {info?.name} – ₹{info?.price}
                  </li>
                );
              })}
            </ul>
          </div>
        );
      })}
    </>
  );
};

export default RestaurantMenu;