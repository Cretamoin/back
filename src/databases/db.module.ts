import { Module } from '@nestjs/common';
import {TypeOrmModule} from '@nestjs/typeorm';
import {ConfigModule, ConfigService} from '@nestjs/config';
@Module({
    imports:[
        TypeOrmModule.forRootAsync({
            imports: [ConfigModule],
            inject: [ConfigService],
            useFactory: (configservice:ConfigService) => ({
                type: 'postgres',
                host: configservice.get('POSTGRES_HOST'),
                port: configservice.get('POSTGRES_PORT'),
                username: configservice.get('POSTGRES_USER'),
                password: configservice.get('POSTGRES_PASSWORD'),
                database: configservice.get('POSTGRES_DB'),
                entities: [__dirname + '/../**/*.entity.{ts,js}'],
                synchronize: true,
                logging: true
            })
        })
    ]
})
export class DatabaseModule{}