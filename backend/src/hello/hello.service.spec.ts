import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { HelloService } from './hello.service';
import { HelloEntity } from '../entities/hello.entity';

describe('HelloService', () => {
  let service: HelloService;
  let repository: Repository<HelloEntity>;

  const mockRepository = {
    count: jest.fn(),
    create: jest.fn(),
    save: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        HelloService,
        {
          provide: getRepositoryToken(HelloEntity),
          useValue: mockRepository,
        },
      ],
    }).compile();

    service = module.get<HelloService>(HelloService);
    repository = module.get<Repository<HelloEntity>>(
      getRepositoryToken(HelloEntity),
    );
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('getHello', () => {
    it('should return Hello World message', async () => {
      const result = await service.getHello();
      expect(result).toEqual({ message: 'Hello World' });
    });
  });

  describe('testDatabaseConnection', () => {
    it('should return true when database is connected', async () => {
      mockRepository.count.mockResolvedValue(0);
      const result = await service.testDatabaseConnection();
      expect(result).toBe(true);
    });

    it('should return false when database connection fails', async () => {
      mockRepository.count.mockRejectedValue(new Error('Connection failed'));
      const result = await service.testDatabaseConnection();
      expect(result).toBe(false);
    });
  });

  describe('createHelloMessage', () => {
    it('should create and save a hello message', async () => {
      const message = 'Test message';
      const mockEntity = { id: 1, message, createdAt: new Date() };
      
      mockRepository.create.mockReturnValue(mockEntity);
      mockRepository.save.mockResolvedValue(mockEntity);

      const result = await service.createHelloMessage(message);
      
      expect(mockRepository.create).toHaveBeenCalledWith({ message });
      expect(mockRepository.save).toHaveBeenCalledWith(mockEntity);
      expect(result).toEqual(mockEntity);
    });
  });
});
