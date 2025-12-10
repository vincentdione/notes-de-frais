import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { HelloEntity } from '../entities/hello.entity';
import { HelloResponseDto } from './dto/hello-response.dto';

@Injectable()
export class HelloService {
  constructor(
    @InjectRepository(HelloEntity)
    private readonly helloRepository: Repository<HelloEntity>,
  ) {}

  async getHello(): Promise<HelloResponseDto> {
    return {
      message: 'Hello World',
    };
  }

  async testDatabaseConnection(): Promise<boolean> {
    try {
      const count = await this.helloRepository.count();
      return true;
    } catch (error) {
      return false;
    }
  }

  async createHelloMessage(message: string): Promise<HelloEntity> {
    const hello = this.helloRepository.create({ message });
    return await this.helloRepository.save(hello);
  }
}
