import Card from "@mui/material/Card"
import CardContent from "@mui/material/CardContent"
import Typography from "@mui/material/Typography"
import { useNavigate } from "react-router-dom"

function FoodCard({ product }) {
  const navigate = useNavigate()

  return (
    <Card
      onClick={() =>
        navigate(`/product/${product.code}`, { state: { product } })
      }
      sx={{ cursor: "pointer", margin: 2 }}
    >
      <CardContent>
        <Typography variant="h6">
          {product.product_name || "Unknown"}
        </Typography>

        <Typography color="text.secondary">
          {product.brands || "No Brand"}
        </Typography>
      </CardContent>
    </Card>
  )
}

export default FoodCard