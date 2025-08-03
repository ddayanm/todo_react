import React, { useEffect, useState } from "react";
import "./Menu.css";
import { MdDeleteForever } from "react-icons/md";

const Menu = ({ readProduct, products, deleteProduct, toOrder }) => {
  const [isHideTools, setIsHideTools] = useState(false);
  console.log(products);
  useEffect(() => {
    readProduct();
  }, []);
  return (
    <div>
      <div id="menu">
        <div class="container">
          <div class="menu">
            <div class="h1text">
              <h1>Menu</h1>
            </div>
            <div class="menu-content">
              {products.map((item) => (
                <div
                  key={item.id}
                  onMouseOver={() => setIsHideTools(true)}
                  onMouseLeave={() => setIsHideTools(false)}
                  id="box"
                >
                  <div class="block">
                    <img src={item.image} alt="" />
                    <div
                      style={{ display: isHideTools ? "flex" : "none" }}
                      className="tools"
                    >
                      <span className="delete">
                        <MdDeleteForever
                          size={20}
                          color="red"
                          onClick={() => deleteProduct(item.id)}
                        />
                      </span>
                      {/* <span className="edit">
                        <MdOutlineEdit size={20} color="blue" />
                      </span> */}
                    </div>
                    <h2>{item.name}</h2>
                    <div class="toOrder">
                      <p>${item.price}</p>
                      <button
                        onClick={() => toOrder({ ...item, count: 1 })}
                        id="toOrder"
                      >
                        to order
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Menu;

{
  /* <div class="edit-Input">
  <div class="editInp">
    <input
      class="imageEdit"
      type="text"
      placeholder="choose file"
    />
    <input class="nameEdit" type="text" placeholder="name" />
    <input class="priceEdit" type="text" placeholder="price" />
    <div id="edit">
      <button class="btnEdit">edit</button>
    </div>
  </div>
  <div class="editIcon">
    <span class="editIcons">
      <ion-icon name="close-outline"></ion-icon>
    </span>
  </div>
</div> */
}
