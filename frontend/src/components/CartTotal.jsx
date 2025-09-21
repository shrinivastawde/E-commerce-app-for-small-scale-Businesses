import React, { useContext } from "react";
import Title from "./Title";
import { ShopContext } from "../context/ShopContext";

const CartTotal = () => {
  const { currency, delivery_fees, getCartAmount } = useContext(ShopContext);
  
  const cartTotal = getCartAmount(); // Store it before rendering

  return (
    <div className="w-full">
      <div className="text-2xl">
        <Title text1={"CART"} text2={"TOTALS"} />
      </div>

      <div className="flex flex-col gap-2 mt-2 text-sm">
        <div className="flex justify-between">
          <p>Subtotal</p>
          <p>{currency} {cartTotal}.00</p>
        </div>
        <div className="flex justify-between">
          <p>Delivery Fee</p>
          <p>{currency} {delivery_fees}.00</p>
        </div>
        <hr />
        <div className="flex justify-between">
          <b>Total</b>
          <b>{currency} {cartTotal === 0 ? 0 : cartTotal + delivery_fees}.00</b>
        </div>
      </div>
    </div>
  );
};

export default CartTotal;