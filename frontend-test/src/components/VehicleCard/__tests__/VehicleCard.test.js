import React from 'react';
import { render } from '@testing-library/react';
import VehicleCard from '..';
import { MEDIA_TABLET_UP } from '../../../constants/breakpoints';

const vehicle = {
  id: 'fpace',
  price: '£40,000',
  description: "Jaguar's luxury performance SUV.",
  media: [
    { name: 'vehicle', url: '/images/16x9/fpace_k17.jpg' },
    { name: 'vehicle', url: '/images/1x1/fpace_k17.jpg' },
  ],
};

describe('<VehicleCard /> Tests', () => {
  it('Should render name as a heading, price and description', () => {
    const { getByRole, getByText } = render(<VehicleCard vehicle={vehicle} />);

    expect(getByRole('heading', { level: 2 }).textContent).toBe('F-PACE');
    expect(getByText('From £40,000')).toBeTruthy();
    expect(getByText("Jaguar's luxury performance SUV.")).toBeTruthy();
  });

  it('Should use the 1:1 image by default with descriptive alt text', () => {
    const { getByAltText } = render(<VehicleCard vehicle={vehicle} />);
    const img = getByAltText('Jaguar F-PACE');

    expect(img.getAttribute('src')).toBe('/images/1x1/fpace_k17.jpg');
    expect(img.getAttribute('loading')).toBe('lazy');
  });

  it('Should serve the 16:9 image from tablet upwards', () => {
    const { container } = render(<VehicleCard vehicle={vehicle} />);
    const source = container.querySelector('picture source');

    expect(source.getAttribute('media')).toBe(MEDIA_TABLET_UP);
    expect(source.getAttribute('srcset')).toBe('/images/16x9/fpace_k17.jpg');
  });
});
