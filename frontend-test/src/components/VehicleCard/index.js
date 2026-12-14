import React from 'react';
import './style.scss';
import formatVehicleName from '../../utils/formatVehicleName';
import { MEDIA_TABLET_UP } from '../../constants/breakpoints';

const getImageUrl = (media, ratio) => {
  const image = media.find((item) => item.url.includes(ratio));
  return image ? image.url : undefined;
};

const VehicleCard = ({ vehicle }) => {
  const squareImage = getImageUrl(vehicle.media, '1x1');
  const wideImage = getImageUrl(vehicle.media, '16x9');
  const name = formatVehicleName(vehicle.id);
  return (
    <article className="vehicle-card">
      <picture className="vehicle-card__media">
        <source media={MEDIA_TABLET_UP} srcSet={wideImage} />
        <img
          className="vehicle-card__image"
          src={squareImage}
          alt={`Jaguar ${name}`}
          loading="lazy"
        />
      </picture>
      <div className="vehicle-card__content">
        <h2 className="vehicle-card__title">{name}</h2>
        <p className="vehicle-card__price">{`From ${vehicle.price}`}</p>
        <p className="vehicle-card__description">{vehicle.description}</p>
      </div>
    </article>
  );
};

export default VehicleCard;
