import React from 'react';
import useData from './useData';
import './style.scss';
import VehicleCard from '../VehicleCard';

export default function VehicleList() {
  const [loading, error, vehicles] = useData();

  const renderContent = () => {
    if (loading) {
      return <output data-testid="loading">Loading vehicles…</output>;
    }

    if (error) {
      return <div data-testid="error" role="alert">{error}</div>;
    }

    if (!vehicles.length) {
      return <p data-testid="results">No vehicles are available at the moment.</p>;
    }

    return (
      <div data-testid="results">
        <ul className="vehicle-list">
          {vehicles.map((vehicle, index) => (
            <li
              key={vehicle.id}
              className="vehicle-list__item"
              style={{ '--index': index }}
            >
              <VehicleCard vehicle={vehicle} />
            </li>
          ))}
        </ul>
      </div>
    );
  };

  return (
    <main>
      <h1 className="visually-hidden">Jaguar vehicle range</h1>
      {renderContent()}
    </main>
  );
}
