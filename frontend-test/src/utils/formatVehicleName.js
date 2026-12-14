/**
 * Formats a vehicle id into a display name.
 * e.g. 'fpace' → 'F-PACE', 'xe' → 'XE'
 *
 * @param {string} id
 * @return {string}
 */
export default function formatVehicleName(id) {
  const name = id.toUpperCase();
  const match = name.match(/^([A-Z])([A-Z]{3,})$/);

  return match ? `${match[1]}-${match[2]}` : name;
}
