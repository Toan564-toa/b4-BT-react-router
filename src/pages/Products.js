import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import axios from "axios";
import { Link } from "react-router-dom";

const Products = () => {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const loadData = async () => {
      const response = await axios.get("https://fakestoreapi.com/products");

      console.log("response: ", response);
      setData(response.data ?? []);
    };

    loadData();

  }, []);

  // useEffect(()=> {
  //   console.log("data: ", data);
  //   const response = data.filter(s => s.title.toLowerCase().includes( search.toLowerCase()) );
  //   // console.log("search: ", data.filter(s => s.title.toLowerCase().includes( search.toLowerCase()) ));
  //   setData(response);
  // }, [search])

  return (
    <div>
      <Header />
      <div className="main">
        <h1 style={{marginBottom: "20px"}}>Danh sách sản phẩm</h1>
        <input className="search" type="text" name="" id="search" placeholder="Tìm kiếm theo tên sản phẩm..." value={search} onChange={(e) => setSearch(e.target.value)} autoComplete="off"/>
        <div className="card">
          {(search ? data.filter(s => s.title.toLowerCase().includes( search.toLowerCase()) ) : data)?.map((item, index) => (
            <Link
              key={item.id}
              className="item"
              to={`/products/${item.id}`}
            >
              <div className="cardItem">
                <img className="image" src={item.image} alt="" />
                <div className="star">
                  <span className="rate">{item.rating.rate}</span>
                </div>
                <div className="cardDesc">
                  <h3>{item.title}</h3>
                  <h3 className="price">{item.price} $</h3>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Products;
