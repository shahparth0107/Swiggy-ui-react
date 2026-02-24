export const Restaurantcard = ({
  name,
  cloudinaryImageId,
  avgRating,
  areaName,
  cuisines,
}) => {
  return (
    <div className="card">
      <img
        src={
          "https://media-assets.swiggy.com/swiggy/image/upload/" +
          cloudinaryImageId
        }
        alt={name}
        className="img"
      />

      <h3>{name}</h3>
      <h4>{avgRating} ⭐</h4>
      <h4>{areaName}</h4>
      <h4>{cuisines?.join(", ")}</h4>
    </div>
  );
};