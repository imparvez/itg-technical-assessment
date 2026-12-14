import { request } from './helpers';

const VEHICLES_ENDPOINT = '/api/vehicles.json';

/**
 * Pull vehicles information
 *
 * @return {Promise<Array.<vehicleSummaryPayload>>}
 */
export default async function getData() {
  const vehicles = await request(VEHICLES_ENDPOINT);
  const detailRequests = vehicles.map((vehicle) => request(vehicle.apiUrl));
  const results = await Promise.allSettled(detailRequests);

  return results
    .map((result, i) => {
      const isValid = result.status === 'fulfilled' && result.value.price;

      return isValid ? { ...vehicles[i], ...result.value } : null;
    }).filter(Boolean);
}
