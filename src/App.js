import React, { useState } from "react";
import Header from "./components/header/Header";
import { Route, Routes, useNavigate } from "react-router-dom";
import Admin from "./components/login/Admin";
import Menu from "./components/menu/Menu";
import Orders from "./components/orders/Orders";
import ErrorPage from "./ui/errorPage/ErrorPage";

const App = () => {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();
  const [order, setOrder] = useState([]);
  // const [count, setCount] = useState(0);
  function createProduct(obj) {
    let data = JSON.parse(localStorage.getItem("products")) || [];
    data.push(obj);
    localStorage.setItem("products", JSON.stringify(data));
  }

  function readProduct() {
    let data = JSON.parse(localStorage.getItem("products")) || [];
    setProducts(data);
  }
  function deleteProduct(id) {
    let data = JSON.parse(localStorage.getItem("products")) || [];
    data = data.filter((item) => item.id !== id);
    localStorage.setItem("products", JSON.stringify(data));
    readProduct();
  }
  function toOrder(item) {
    let data = JSON.parse(localStorage.getItem("order")) || [];
    data.push(item);
    localStorage.setItem("order", JSON.stringify(data));
    readToOrder();
    navigate("/orders");
  }

  function readToOrder() {
    let data = JSON.parse(localStorage.getItem("order")) || [];
    setOrder(data);
  }

  function deleteOrder(id) {
    let data = JSON.parse(localStorage.getItem("order")) || [];
    data = data.filter((item) => item.id !== id);
    localStorage.setItem("order", JSON.stringify(data));
    readToOrder();
  }

  function increase(id) {
    let data = JSON.parse(localStorage.getItem("order")) || [];
    data = data.map((el) =>
      el.id == id ? { ...el, count: el.count + 1 } : el
    );

    localStorage.setItem("order", JSON.stringify(data));
    readToOrder();
  }

  function decrease(id) {
    let data = JSON.parse(localStorage.getItem("order")) || [];
    data = data.map((el) =>
      el.id == id ? { ...el, count: el.count > 1 ? el.count - 1 : el.count } : el
  );

    localStorage.setItem("order", JSON.stringify(data));
    readToOrder();
  }

  return (
    <div>
      <Header />
      <Routes>
        <Route
          path="/"
          element={
            <Menu
              readProduct={readProduct}
              products={products}
              deleteProduct={deleteProduct}
              toOrder={toOrder}
            />
          }
        />
        <Route path="*" element={<ErrorPage />} />
        <Route
          path="/admin"
          element={<Admin createProduct={createProduct} />}
        />
        <Route
          path="/orders"
          element={
            <Orders
              readToOrder={readToOrder}
              order={order}
              deleteOrder={deleteOrder}
              increase={increase}
              decrease={decrease}
            />
          }
        />
      </Routes>
    </div>
  );
};

export default App;
