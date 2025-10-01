import React from 'react';
import '../styles/main.css';
import SecondaryBtn from './SecondaryBtn';
import useSmallScreen from '../hooks/useSmallScreen';
import { useProduct } from '../hooks/useProduct';
import infoIcon from '../img/Info_fill.svg'

function ProductCard(props) {
  const isSmallScreen = useSmallScreen();
  const { title, text, price, oldPrice, image } = useProduct(props);
  return (
    <div className='product-card'>
      <div className='image-wrapper'>
        <img src={image} alt="product-image" />
      </div>
      <button className='info-btn' aria-label='see product info'><img src={infoIcon} alt="info icon" width={22} height={22} /></button>
      <div className='product-info'>
        <h3 className='text-card-title'>{title}</h3>
        <p className='text-card-info'>{text}</p>
        <div className='product-price'>
          <span className={`old-price ${!oldPrice ? 'js-none' : ''}`}>${oldPrice}</span>
          <span className='price'>${price}</span>
        </div>
        <SecondaryBtn text="Add to Card" onClick={onclick} />
      </div>
    </div>
  );
}
export default ProductCard;
