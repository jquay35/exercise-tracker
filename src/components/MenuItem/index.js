import React from "react"

function MenuItem(props) {
  const itemId = props.itemId
  const itemPrice = props.itemPrice
  const itemName = props.itemName
  const itemDescription = props.itemDescription

  return (
    <div className="menu-item" id={"menu-item-" + itemId}>
      <span>{"$" + itemPrice}</span>
      <h2>{itemName}</h2>
      <p>{itemDescription}</p>
      <button>Add to Cart</button>
    </div>
  )
}

export default MenuItem