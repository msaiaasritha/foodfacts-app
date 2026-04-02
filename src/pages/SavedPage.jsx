import { useSelector, useDispatch } from "react-redux"
import { removeItem } from "../store/savedSlice"
import { useNavigate } from "react-router-dom"
import Button from "@mui/material/Button"

function SavedPage() {
  const saved = useSelector((state) => state.saved.items)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  if (!saved.length) return <p>No saved items</p>

  return (
    <div>
      <h2>Saved Items</h2>

      {saved.map((p) => (
        <div key={p.code}>
          <h3>{p.product_name}</h3>

          <Button
            onClick={() =>
              navigate(`/product/${p.code}`, { state: { product: p } })
            }
          >
            View
          </Button>

          <Button onClick={() => dispatch(removeItem(p.code))}>
            Remove
          </Button>
        </div>
      ))}
    </div>
  )
}

export default SavedPage