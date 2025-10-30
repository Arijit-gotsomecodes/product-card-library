import React, { useState } from 'react';
import './ProductCard.css';

export interface ColorOption {
  color: string;
  label?: string;
  image?: string;
}

export interface SizeOption {
  value: string;
  label: string;
}

export interface ProductCardProps {
  image: string;
  images?: string[];
  title: string;
  price: number | string;
  currency?: string;
  description?: string;
  colors?: ColorOption[];
  sizes?: SizeOption[];
  defaultColor?: number;
  defaultSize?: number;
  showQuantity?: boolean;
  onAddToCart?: (product: {
    title: string;
    price: number | string;
    quantity: number;
    selectedColor?: ColorOption;
    selectedSize?: SizeOption;
  }) => void;
  onBuyNow?: (product: {
    title: string;
    price: number | string;
    quantity: number;
    selectedColor?: ColorOption;
    selectedSize?: SizeOption;
  }) => void;
  addToCartText?: string;
  buyNowText?: string;
  className?: string;
  cardStyle?: 'default' | 'compact' | 'detailed';
  width?: number;
  maxWidth?: number;
  minWidth?: number;
  imageHeight?: number;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  image,
  images,
  title,
  price,
  currency = '$',
  description,
  colors = [],
  sizes = [],
  defaultColor = 0,
  defaultSize = 0,
  showQuantity = true,
  onAddToCart,
  onBuyNow,
  addToCartText = 'Add to cart',
  buyNowText = 'Buy now',
  className = '',
  cardStyle = 'default',
  width,
  maxWidth,
  minWidth,
  imageHeight,
}) => {
  const [quantity, setQuantity] = useState(1);
  const [selectedColorIndex, setSelectedColorIndex] = useState(defaultColor);
  const [selectedSizeIndex, setSelectedSizeIndex] = useState(defaultSize);

  const handleQuantityChange = (delta: number) => {
    setQuantity((prev) => Math.max(1, prev + delta));
  };

  const handleAddToCart = () => {
    if (onAddToCart) {
      onAddToCart({
        title,
        price,
        quantity,
        selectedColor: colors[selectedColorIndex],
        selectedSize: sizes[selectedSizeIndex],
      });
    }
  };

  const handleBuyNow = () => {
    if (onBuyNow) {
      onBuyNow({
        title,
        price,
        quantity,
        selectedColor: colors[selectedColorIndex],
        selectedSize: sizes[selectedSizeIndex],
      });
    }
  };

  const cardStyles: React.CSSProperties = {
    ...(width && { width: `${width}px` }),
    ...(maxWidth && { maxWidth: `${maxWidth}px` }),
    ...(minWidth && { minWidth: `${minWidth}px` }),
  };

  const imageWrapperStyles: React.CSSProperties = {
    ...(imageHeight && { height: `${imageHeight}px` }),
  };

  // Determine which image to display
  const getCurrentImage = () => {
    // If color has an associated image, use it
    if (colors.length > 0 && colors[selectedColorIndex]?.image) {
      return colors[selectedColorIndex].image!;
    }
    // If images array is provided, use the one at selectedColorIndex
    if (images && images.length > 0) {
      return images[Math.min(selectedColorIndex, images.length - 1)];
    }
    // Fallback to default image
    return image;
  };

  return (
    <div 
      className={`product-card product-card--${cardStyle} ${className}`}
      style={cardStyles}
    >
      <div 
        className="product-card__image-wrapper"
        style={imageWrapperStyles}
      >
        <img src={getCurrentImage()} alt={title} className="product-card__image" />
      </div>

      <div className="product-card__content">
        <h3 className="product-card__title">{title}</h3>

        {description && cardStyle === 'detailed' && (
          <p className="product-card__description">{description}</p>
        )}

        <div className="product-card__price">
          {price}
          {currency}
        </div>

        {sizes.length > 0 && (
          <div className="product-card__options">
            <span className="product-card__label">
              Size{sizes.length > 0 && sizes[0].value ? `(${sizes[0].value})` : ''}
            </span>
            <div className="product-card__sizes">
              {sizes.map((size, index) => (
                <button
                  key={index}
                  className={`product-card__size ${
                    selectedSizeIndex === index ? 'product-card__size--active' : ''
                  }`}
                  onClick={() => setSelectedSizeIndex(index)}
                >
                  {size.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {colors.length > 0 && (
          <div className="product-card__options">
            <span className="product-card__label">Color</span>
            <div className="product-card__colors">
              {colors.map((colorOption, index) => (
                <button
                  key={index}
                  className={`product-card__color ${
                    selectedColorIndex === index ? 'product-card__color--active' : ''
                  }`}
                  style={{ backgroundColor: colorOption.color }}
                  onClick={() => setSelectedColorIndex(index)}
                  title={colorOption.label || colorOption.color}
                />
              ))}
            </div>
          </div>
        )}

        {showQuantity && cardStyle !== 'compact' && (
          <div className="product-card__quantity">
            <button
              className="product-card__quantity-btn"
              onClick={() => handleQuantityChange(-1)}
            >
              -
            </button>
            <span className="product-card__quantity-value">{quantity}</span>
            <button
              className="product-card__quantity-btn"
              onClick={() => handleQuantityChange(1)}
            >
              +
            </button>
          </div>
        )}

        <div className="product-card__actions">
          <button className="product-card__btn product-card__btn--secondary" onClick={handleAddToCart}>
            {addToCartText}
          </button>
          <button className="product-card__btn product-card__btn--primary" onClick={handleBuyNow}>
            {buyNowText}
          </button>
        </div>
      </div>
    </div>
  );
};
