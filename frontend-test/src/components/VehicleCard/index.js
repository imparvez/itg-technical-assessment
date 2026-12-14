import React from 'react';
import './style.scss';

const getImageUrl = (media, ratio) => (media.find((item) => item.url.includes(ratio)) || {}).url;

const VehicleCard = ({ vehicle }) => {
  const squareImage = getImageUrl(vehicle.media, '1x1');
  const wideImage = getImageUrl(vehicle.media, '16x9');
  return (
    <article className="vehicle-card">
      <picture className="vehicle-card__media">
        <source media="(min-width: 768px)" srcSet={wideImage} />
        <img
          className="vehicle-card__image"
          src={squareImage}
          alt={vehicle.id}
          loading="lazy"
        />
      </picture>
      <div className="vehicle-card__content">
        <h2 className="vehicle-card__title">{vehicle.id}</h2>
        <p className="vehicle-card__price">
          From
          {vehicle.price}
        </p>
        <p className="vehicle-card__description">{vehicle.description}</p>
      </div>
    </article>
  );
};

export default VehicleCard;
