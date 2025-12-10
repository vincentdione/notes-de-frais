import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiOkResponse } from '@nestjs/swagger';
import { HelloService } from './hello.service';
import { HelloResponseDto } from './dto/hello-response.dto';

@ApiTags('hello')
@Controller('hello')
export class HelloController {
  constructor(private readonly helloService: HelloService) {}

  @Get()
  @ApiOperation({
    summary: 'Récupérer le message Hello World',
    description: 'Retourne un message de bienvenue simple',
  })
  @ApiOkResponse({
    description: 'Message retourné avec succès',
    type: HelloResponseDto,
  })
  async getHello(): Promise<HelloResponseDto> {
    return this.helloService.getHello();
  }
}
