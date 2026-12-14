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

    return (
      <div data-testid="results">
        <ul className="vehicle-list">
          {vehicles.map((vehicle) => (
            <li key={vehicle.id} className="vehicle-list__item">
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
