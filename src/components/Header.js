import React from 'react'
import { Link } from 'react-router-dom'

const Header = () => {
  return (
    <div className='header'>
      <h2>Shop</h2>
      <nav>
        <Link className='li' to={`/`}>Trang chủ</Link>
        <Link className='li'to={`/products`}>Sản phẩm</Link>
        <Link className='li' to={`/about`}>Về chúng tôi</Link>
      </nav>
      <div>
        <Link className='li' to={`/cart`}>Giỏ hàng</Link>
      </div>
    </div>
  )
}

export default Header