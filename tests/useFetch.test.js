import { renderHook, act, waitFor } from '@testing-library/react';
import axios from 'axios';
import useFetch from '../src/hooks/useFetch';

jest.mock('axios');

describe('useFetch', () => {
  beforeEach(() => axios.get.mockReset());

  test('consulta la URL y guarda la respuesta', async () => {
    const payload = { results: [{ trackId: 1, trackName: 'Luna' }] };
    axios.get.mockResolvedValueOnce({ data: payload });

    const { result } = renderHook(() => useFetch('https://api.example.com/songs'));

    expect(result.current.loading).toBe(true);
    await waitFor(() => expect(result.current.loading).toBe(false));

    expect(axios.get).toHaveBeenCalledWith(
      'https://api.example.com/songs',
      expect.objectContaining({ signal: expect.anything() })
    );
    expect(result.current.data).toEqual(payload);
    expect(result.current.error).toBe('');
  });

  test('expone el error cuando falla la petición', async () => {
    axios.get.mockRejectedValueOnce(new Error('Fallo de red'));
    const { result } = renderHook(() => useFetch('https://api.example.com/songs'));

    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.error).toBe('Fallo de red');
    expect(result.current.data).toBeNull();
  });

  test('no consulta cuando no recibe URL', async () => {
    const { result } = renderHook(() => useFetch(''));
    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(axios.get).not.toHaveBeenCalled();
    expect(result.current.data).toBeNull();
  });

  test('permite repetir la petición con refetch', async () => {
    axios.get
      .mockResolvedValueOnce({ data: { value: 1 } })
      .mockResolvedValueOnce({ data: { value: 2 } });

    const { result } = renderHook(() => useFetch('https://api.example.com/value'));
    await waitFor(() => expect(result.current.data).toEqual({ value: 1 }));

    act(() => result.current.refetch());
    await waitFor(() => expect(result.current.data).toEqual({ value: 2 }));
    expect(axios.get).toHaveBeenCalledTimes(2);
  });
});
