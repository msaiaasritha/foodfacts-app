import { useParams, useNavigate } from "react-router-dom"
import { useEffect, useState } from "react"
import axios from "axios"

function DetailPage({ saved, dispatch }) {
  const { barcode } = useParams()
  const navigate = useNavigate()

  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false

    const fetchData = async () => {
      try {
        const res = await axios.get(
          `https://world.openfoodfacts.org/api/v0/product/${barcode}.json`
        )

        if (!cancelled) {
          setProduct(res.data.product)
        }
      } catch (err) {
        console.error(err)
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    fetchData()

    return () => (cancelled = true)
  }, [barcode])

  const isSaved = saved.some((p) => p.code === barcode)

  const handleSave = () => {
    if (isSaved) {
      dispatch({ type: "REMOVE", code: barcode })
    } else {
      dispatch({ type: "ADD", product })
    }
  }

  if (loading) return <p>Loading...</p>

  return (
    <div>
      <button onClick={() => navigate(-1)}>Back</button>

      <h2>{product.product_name}</h2>

      <p>{product.brands}</p>

      <p>Calories: {product.nutriments?.["energy-kcal_100g"]}</p>

      <button onClick={handleSave}>
        {isSaved ? "Remove" : "Save"}
      </button>
    </div>
  )
}

export default DetailPage