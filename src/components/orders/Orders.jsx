import React, { useEffect } from "react";
import "./Orders.css";
import { FaMinus } from "react-icons/fa";
import { FaPlus } from "react-icons/fa";
const Orders = ({ readToOrder, order, deleteOrder, increase,decrease }) => {
  useEffect(() => {
    readToOrder();
  }, []);
let totalPrice = order.reduce((acc, item) => acc + item.price * item.count ,0)
  return (
    <div>
      <div id="orders">
        <div className="container">
          <div className="orders">
            <div className="orders-content">
              <h1>MY ORDERS</h1>
            </div>
            <div className="order">
              {order.map((item) => (
                <div key={item.id} className="card">
                  <img
                    className="imageOrder"
                    src={item.image}
                    alt={item.name}
                  />
                  <div className="price">
                    <h3>{item.name}</h3>
                    <p>{item.price}$</p>
                  </div>
                  <div className="buttons">
                    <button onClick={() => deleteOrder(item.id)}>
                      delete order
                    </button>
                    <div className="calculate">
                   
                      <FaMinus
                        size={16}
                        style={{
                          backgroundColor: "#DDAA27",
                          borderRadius: "10px",
                          padding: "5px 10px",
                        }}
                        onClick={()=>decrease(item.id)}
                        // onClick={() =>count + 1}
                        // onClick={() => item.count - 1}
                      />
                      <span>{item.count}x</span>
                      <FaPlus
                        size={16}
                        style={{
                          backgroundColor: "#DDAA27",
                          borderRadius: "10px",
                          padding: "5px 10px",
                        }}
                        onClick={()=> increase(item.id)}
                        // onClick={() => count - 1}
                        // onClick={() => item.count + 1}
                      />
                    </div>
                  </div>
                </div>
              ))}

              <div className="toOrderBtn">
                <button>to order</button>
              </div>
            </div>
          </div>
          <h2>{totalPrice}$</h2>
        </div>
      </div>
    </div>
  );
};

export default Orders;
