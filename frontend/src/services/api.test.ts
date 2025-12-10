import axios from 'axios';
import { helloApi } from './api';

jest.mock('axios');

const mockedAxios = axios as jest.Mocked<typeof axios>;

describe('API Service', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('helloApi.getHello', () => {
    it('should fetch hello message successfully', async () => {
      const mockResponse = {
        data: { message: 'Hello World' },
        status: 200,
        statusText: 'OK',
        headers: {},
        config: {} as any,
      };

      mockedAxios.create.mockReturnValue({
        get: jest.fn().mockResolvedValue(mockResponse),
      } as any);

      const result = await helloApi.getHello();

      expect(result).toEqual({ message: 'Hello World' });
    });

    it('should handle API errors', async () => {
      mockedAxios.create.mockReturnValue({
        get: jest.fn().mockRejectedValue(new Error('Network Error')),
      } as any);

      await expect(helloApi.getHello()).rejects.toThrow('Network Error');
    });
  });
});
