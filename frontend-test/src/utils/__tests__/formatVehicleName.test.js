import formatVehicleName from '../formatVehicleName';

describe('formatVehicleName', () => {
  it('Should add a hyphen after a single-letter prefix', () => {
    expect(formatVehicleName('fpace')).toBe('F-PACE');
    expect(formatVehicleName('ipace')).toBe('I-PACE');
  });

  it('Should uppercase short names without a hyphen', () => {
    expect(formatVehicleName('xe')).toBe('XE');
    expect(formatVehicleName('xj')).toBe('XJ');
  });
});
