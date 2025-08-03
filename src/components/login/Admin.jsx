import React, { useState } from "react";
import "./Admin.css";
import { useNavigate } from "react-router-dom";
const Admin = ({ createProduct }) => {
  const [image, setImage] = useState("");
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  // const [imageError, setImageError] = useState("", "Заполните поле!");
  // const [nameError, setNameError] = useState("", "Поражаюсь твоим мозгам...");
  // const [priceError, setPriceError] = useState("", "Просто слов нет •_•");
  // const [error, setError] = useState("");
  const navigate = useNavigate();

  function handleCreate() {
    if (!name.trim() || !image.trim() || !price.trim()) {
      alert("•_•");
      return;
    }
    createProduct({
      name: name,
      price: price,
      image: image,
      count: 1,
      id: Date.now(),
    });
    setName("");
    setImage("");
    setPrice("");
  }
  return (
    <div>
      <div id="admin">
        <div className="container">
          <div className="admin">
            <div className="admin-content">
              <h1>CREATE PRODUCT</h1>
            </div>
            <div className="create-product">
              <div className="input">
                {/* {image && imageError && (
                  <div style={{ color: "red" }}>{imageError}</div>
                )} */}
                <input
                  onChange={(e) => setImage(e.target.value)}
                  class="chooseInp"
                  type="text"
                  placeholder="choose file"
                />
                {/* {name && nameError && (
                  <div style={{ color: "red" }}>{nameError}</div>
                )} */}

                <input
                  onChange={(e) => setName(e.target.value)}
                  class="foodN"
                  type="text"
                  placeholder="food name"
                />
                {/* {price && priceError && (
                  <div style={{ color: "red" }}>{priceError}</div>
                )} */}

                <input
                  onChange={(e) => setPrice(e.target.value)}
                  class="priceInp"
                  type="text"
                  placeholder="price"
                />
              </div>
              <div className="btn">
                <button
                  onClick={handleCreate }
                  class="btnCreate"
                >
                  create
                </button>
                {/* <button class="clearAll">clearAll</button> */}
              </div>
            </div>
            {/* <img
              src="https://img.freepik.com/free-psd/food-text-effect-with-handrawn-doodle_17005-1408.jpg"
              alt=""
            /> */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admin;
