import AppBar from "@mui/material/AppBar"
import Toolbar from "@mui/material/Toolbar"
import Button from "@mui/material/Button"
import Badge from "@mui/material/Badge"
import { NavLink } from "react-router-dom"
import { useSelector } from "react-redux"

function NavBar() {
  const count = useSelector((state) => state.saved.items.length)

  return (
    <AppBar position="static">
      <Toolbar>
        <Button color="inherit" component={NavLink} to="/">
          Search
        </Button>

        <Button color="inherit" component={NavLink} to="/saved">
          Saved <Badge badgeContent={count} color="secondary" />
        </Button>
      </Toolbar>
    </AppBar>
  )
}

export default NavBar