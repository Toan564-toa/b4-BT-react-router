import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import { useParams } from "react-router-dom";
import axios from "axios";

const ProductDetail = () => {
  const { id } = useParams();
  // console.log("id: ", id);
  const [data, setData] = useState();
  const [cart, setCart] = useState([]);
  console.log("cart: ", cart);

  const loadCart = () => {
    setCart(JSON.parse(localStorage.getItem("cart")));
  };

  // useEffect(() => {
  //   const res = loadCart();
  //   setCart(res ?? []);
  // }, []);

  useEffect(() => {
    const loadData = async () => {
      const response = await axios.get(
        `https://fakestoreapi.com/products/${id}`,
      );

      // console.log("response: ", response);
      loadCart();

      setData(response.data ?? []);
    };

    loadData();
  }, [id]);

  const addCart = () => {
    let objData = { id: Number(id), total: Number(1) };
    if (cart.length > 0) {
      const check = cart.find((c) => Number(c.id) === Number(id));
      console.log("check: ", check);
      if (check) {
        check.total += 1;
        localStorage.setItem("cart", JSON.stringify(cart));
      } else {
        localStorage.setItem("cart", JSON.stringify([...cart, objData]));
      }
    } else {
      localStorage.setItem("cart", JSON.stringify([objData]));
    }

    alert("Thêm giỏ hàng thành công!");
    loadCart();
  };

  return (
    <div>
      <Header />
      <div className="main">
        <div className="detail">
          {data && (
            <>
              <img className="img-detail" src={data.image} alt="" />
              <section className="desc-detail">
                <h1 className="detail-item">{data.title}</h1>
                <p className="detail-item">{data.description}</p>
                <p className="detail-item price">
                  <span>${data.price}</span>{" "}
                  <button className="detail-btn" onClick={() => addCart()}>
                    Thêm
                  </button>
                </p>
              </section>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
