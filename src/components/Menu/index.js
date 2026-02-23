import React from "react"
import MenuItem from "../MenuItem"

function Menu(props) {
  const menuName = props.menuName
  const menuItems = props.menuItems

  return (
    <div className="menu">
      <h1>{menuName} Menu</h1>

      <div className="menuItems">
        {menuItems.map(function (item) {
          return <MenuItem key={item.itemId} {...item} />
        })}
      </div>
    </div>
  )
}

export default Menu