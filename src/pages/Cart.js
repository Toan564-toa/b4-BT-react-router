import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import axios from "axios";

const Cart = () => {
  const [data, setData] = useState([]);
  const [cart, setCart] = useState([]);
  const [full, setFull] = useState([]);
  // console.log("data: ", data);
  // console.log("cart: ", cart);
  // console.log("full", full);

  const loadCart = () => {
    setCart(JSON.parse(localStorage.getItem("cart")));
  };

  const loadData = async () => {
    const response = await axios.get("https://fakestoreapi.com/products");

    // console.log("response: ", response);
    setData(response.data ?? []);
  };

  useEffect(() => {
    loadCart();
    loadData();
  }, []);

  useEffect(() => {
    const fullData = cart.map((item) => {
      const check = data.find((f) => Number(f.id) === item.id);
      return { ...check, total: item.total };
    });
    setFull(fullData);
  }, [cart, data]);

  const handleTotal = (id, type) => {
    const res = cart.find((c) => Number(c.id) === Number(id));
    console.log("res: ", res);
    if (type === 0) {
      res.total += 1;
    }
    if (type === 1) {
      if (res.total > 1) {
        res.total -= 1;
      } else {
        alert("Không thể giảm nữa!");
      }
    }
    localStorage.setItem("cart", JSON.stringify(cart));
    loadCart();
  };

  const del = (id) => {
    console.log("id: ", id);
    // eslint-disable-next-line no-restricted-globals
    if (confirm("Bạn có chắc muốn xóa sản phẩm này?")) {
      const res = cart.filter((c) => Number(c.id) !== Number(id));
      localStorage.setItem("cart", JSON.stringify(res));
      loadCart();
    }
  };

  return (
    <div>
      <Header />
      <div className="main">
        <h1>Cart</h1>
        <table>
          <thead>
            <tr>
              <th>STT</th>
              <th>Hình ảnh</th>
              <th>Sản phẩm</th>
              <th>Số lượng</th>
              <th>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {full?.map((item, index) => (
              <tr key={index}>
                <td className="td1">{index + 1}</td>
                <td className="td2">
                  <img
                    src={item?.image}
                    alt=""
                    width={50}
                    height={50}
                    style={{ objectFit: "cover" }}
                  />
                </td>
                <td className="td3">{item.title}</td>
                <td className="td4">
                  <span className="tt" onClick={() => handleTotal(item.id, 0)}>
                    +
                  </span>
                  {item.total}
                  <span className="tt" onClick={() => handleTotal(item.id, 1)}>
                    -
                  </span>
                </td>
                <td className="td5">
                  <button className="detail-btn" onClick={() => del(item.id)}>
                    Xóa
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Cart;
