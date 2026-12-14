import { request } from '../helpers';

describe('request', () => {
  beforeEach(() => {
    global.fetch = jest.fn();
  });

  it('Should return parsed JSON on success', async () => {
    fetch.mockResolvedValueOnce({ ok: true, json: () => Promise.resolve({ id: 'xe' }) });

    await expect(request('/api/test.json')).resolves.toEqual({ id: 'xe' });
  });

  it('Should throw when the response is not ok', async () => {
    fetch.mockResolvedValueOnce({ ok: false, status: 404 });

    await expect(request('/api/missing.json')).rejects.toThrow('404');
  });

  it('Should throw on network error', async () => {
    fetch.mockRejectedValueOnce(new Error('Network error'));

    await expect(request('/api/test.json')).rejects.toThrow('Network error');
  });
});
