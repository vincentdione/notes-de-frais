import { ApiProperty } from '@nestjs/swagger';
import { IHelloResponse } from '@monorepo/shared';

export class HelloResponseDto implements IHelloResponse {
  @ApiProperty({
    description: 'Message de bienvenue',
    example: 'Hello World',
    required: true,
  })
  message: string;
}
