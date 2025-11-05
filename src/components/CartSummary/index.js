import CartContext from '../../context/CartContext'

import './index.css'

const cartSummary = () => (
  <CartContext.Consumer>
    {value => {
      const {cartList} = value
      let totalscore = 0
      cartList.forEach(eachItem => {
        totalscore += eachItem.price * eachItem.quantity
      })

      return (
        <div>
          <h1>
            Order total: <span>Rs {totalscore}/-</span>
          </h1>
          <p>{cartList.length} items in Cart</p>
          <button type="button">Checkout</button>
        </div>
      )
    }}
  </CartContext.Consumer>
)

export default cartSummary
