import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { HelloModule } from './hello/hello.module';
import { HelloEntity } from './entities/hello.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'database.sqlite',
      entities: [HelloEntity],
      synchronize: true,
      logging: false,
    }),
    HelloModule,
  ],
})
export class AppModule {}
