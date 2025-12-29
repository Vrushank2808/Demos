import { motion } from 'framer-motion';
import { Star, Clock, Flame } from 'lucide-react';
import './Card.css';

const Card = ({
  image,
  title,
  description,
  price,
  originalPrice,
  rating,
  category,
  prepTime,
  isSpicy,
  isNew,
  isBestSeller,
  onClick,
  variant = 'default'
}) => {
  return (
    <motion.div
      className={`card card-${variant}`}
      whileHover={{ y: -10 }}
      transition={{ duration: 0.3 }}
      onClick={onClick}
    >
      <div className="card-image-wrapper">
        <img src={image} alt={title} className="card-image" />
        <div className="card-overlay"></div>

        {/* Badges */}
        <div className="card-badges">
          {isNew && <span className="badge badge-new">New</span>}
          {isBestSeller && <span className="badge badge-bestseller">Best Seller</span>}
          {isSpicy && <span className="badge badge-spicy"><Flame size={14} /></span>}
        </div>

        {/* Category */}
        {category && <span className="card-category">{category}</span>}
      </div>

      <div className="card-content">
        <h3 className="card-title">{title}</h3>

        {description && (
          <p className="card-description">{description}</p>
        )}

        <div className="card-meta">
          {rating && (
            <div className="card-rating">
              <Star size={16} className="star-icon" fill="currentColor" />
              <span>{rating}</span>
            </div>
          )}

          {prepTime && (
            <div className="card-time">
              <Clock size={16} />
              <span>{prepTime}</span>
            </div>
          )}
        </div>

        {price && (
          <div className="card-price-wrapper">
            <span className="card-price">${price}</span>
            {originalPrice && (
              <span className="card-original-price">${originalPrice}</span>
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default Card;
