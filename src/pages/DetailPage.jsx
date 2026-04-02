import { useLocation, useNavigate } from "react-router-dom"
import { useSelector, useDispatch } from "react-redux"
import { addItem, removeItem } from "../store/savedSlice"
import Button from "@mui/material/Button"

function DetailPage() {
  const { state } = useLocation()
  const navigate = useNavigate()

  const product = state?.product

  const dispatch = useDispatch()
  const saved = useSelector((state) => state.saved.items)

  if (!product) return <p>Product not found</p>

  const isSaved = saved.some((p) => p.code === product.code)

  return (
    <div>
      <Button onClick={() => navigate(-1)}>Back</Button>

      <h2>{product.product_name}</h2>
      <p>{product.brands}</p>

      <Button
        variant="contained"
        onClick={() =>
          isSaved
            ? dispatch(removeItem(product.code))
            : dispatch(addItem(product))
        }
      >
        {isSaved ? "Remove" : "Save"}
      </Button>
    </div>
  )
}

export default DetailPage