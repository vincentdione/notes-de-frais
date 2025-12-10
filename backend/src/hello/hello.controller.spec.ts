import { Test, TestingModule } from '@nestjs/testing';
import { HelloController } from './hello.controller';
import { HelloService } from './hello.service';

describe('HelloController', () => {
  let controller: HelloController;
  let service: HelloService;

  const mockHelloService = {
    getHello: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [HelloController],
      providers: [
        {
          provide: HelloService,
          useValue: mockHelloService,
        },
      ],
    }).compile();

    controller = module.get<HelloController>(HelloController);
    service = module.get<HelloService>(HelloService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('getHello', () => {
    it('should return Hello World message', async () => {
      const expectedResult = { message: 'Hello World' };
      mockHelloService.getHello.mockResolvedValue(expectedResult);

      const result = await controller.getHello();

      expect(result).toEqual(expectedResult);
      expect(service.getHello).toHaveBeenCalled();
    });
  });
});
