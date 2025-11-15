import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { LocationModule } from './location/location.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Location } from './location/location.entity';
import { LocationController } from './location/location.controller';
import { LocationService } from './location/location.service';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'password',
      database: 'postgres',
      entities: [Location],
      synchronize: true,
    }),
    TypeOrmModule.forFeature([Location]),
    LocationModule,
  ],
  controllers: [AppController, LocationController],
  providers: [AppService, LocationService],
})
export class AppModule {}
