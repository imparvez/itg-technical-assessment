import React from 'react';
import { render } from '@testing-library/react';
import VehicleList from '..';
import useData from '../useData';

const mockVehicles = [
  {
    id: 'fpace',
    apiUrl: '/api/vehicle_fpace.json',
    price: '£40,000',
    description: "Jaguar's luxury performance SUV.",
    media: [
      { name: 'vehicle', url: '/images/16x9/fpace_k17.jpg' },
      { name: 'vehicle', url: '/images/1x1/fpace_k17.jpg' },
    ],
  },
];

jest.mock('../useData');

describe('<VehicleList /> Tests', () => {
  it('Should show loading state if it not falsy', () => {
    useData.mockReturnValue([true, 'An error occurred', mockVehicles]);
    const { queryByTestId } = render(<VehicleList />);

    expect(queryByTestId('loading')).not.toBeNull();
    expect(queryByTestId('error')).toBeNull();
    expect(queryByTestId('results')).toBeNull();
  });

  it('Should show error if it is not falsy and loading is finished', () => {
    useData.mockReturnValue([false, 'An error occurred', mockVehicles]);
    const { queryByTestId } = render(<VehicleList />);

    expect(queryByTestId('loading')).toBeNull();
    expect(queryByTestId('error')).not.toBeNull();
    expect(queryByTestId('results')).toBeNull();
  });

  it('Should show results if loading successfully finished', () => {
    useData.mockReturnValue([false, false, mockVehicles]);
    const { queryByTestId } = render(<VehicleList />);

    expect(queryByTestId('loading')).toBeNull();
    expect(queryByTestId('error')).toBeNull();
    expect(queryByTestId('results')).not.toBeNull();
  });

  it('Should render a card for each vehicle', () => {
    useData.mockReturnValue([false, null, mockVehicles]);
    const { getByText, getByAltText } = render(<VehicleList />);

    expect(getByText('F-PACE')).toBeTruthy();
    expect(getByText('From £40,000')).toBeTruthy();
    expect(getByAltText('Jaguar F-PACE')).toBeTruthy();
  });

  it('Should show a message when there are no vehicles', () => {
    useData.mockReturnValue([false, null, []]);
    const { getByText, container } = render(<VehicleList />);

    expect(getByText('No vehicles are available at the moment.')).toBeTruthy();
    expect(container.querySelector('ul')).toBeNull();
  });
});
