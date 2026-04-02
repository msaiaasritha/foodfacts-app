import { useState } from "react"
import TextField from "@mui/material/TextField"
import Button from "@mui/material/Button"
import Box from "@mui/material/Box"

function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("")
  const [error, setError] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!query.trim()) {
      setError("Enter a food name")
      return
    }

    setError("")
    onSearch(query)
  }

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ display: "flex", gap: 1 }}>
      <TextField
        fullWidth
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        error={!!error}
        helperText={error}
        placeholder="Search food..."
      />

      <Button type="submit" variant="contained">
        Search
      </Button>
    </Box>
  )
}

export default SearchBar