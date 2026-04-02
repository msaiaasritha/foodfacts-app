import { useNavigate } from "react-router-dom"

function FoodCard({ product }) {
  const navigate = useNavigate()

  return (
    <div
      className="food-card"
      onClick={() => navigate(`/product/${product.code}`)}
      style={{ cursor: "pointer" }}
    >
      {product.image_small_url && (
        <img src={product.image_small_url} width="100" />
      )}

      <h3>{product.product_name}</h3>
      <p>{product.brands}</p>

      <p>Calories: {product.nutriments?.["energy-kcal_100g"]}</p>
    </div>
  )
}

export default FoodCard