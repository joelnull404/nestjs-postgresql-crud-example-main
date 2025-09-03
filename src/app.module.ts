import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { join } from 'path';
import { CitiesModule } from './cities/cities.module';

@Module({
  imports: [
    ConfigModule.forRoot(),//carga .env
    TypeOrmModule.forRootAsync({ //lee .env y establece coneccion con postgre|
      imports: [ConfigModule],                            //
      inject: [ConfigService],                            //
      useFactory: (configService: ConfigService) => ({    //
        type: 'postgres',
        host: configService.get('DB_HOST'),
        port: +configService.get('DB_PORT'),
        username: configService.get('DB_USERNAME'),
        password: configService.get('DB_PASSWORD'),
        database: configService.get('DB_NAME'),
        entities: [join(process.cwd(), 'dist/**/*.entity.js')],
        // do NOT use synchronize: true in real projects
        synchronize: true,
      }),
    }),
    CitiesModule, //se registra ->nestjs sabe que hay un crud para para cities
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
