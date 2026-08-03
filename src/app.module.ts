import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ImageKitModule } from './imagekit/imagekit.module';
import { ImageKitService } from './imagekit/imagekit.service';
import { BoardsModule } from './boards/boards.module';
import { CardModule } from './card/card.module';
import { ColumnsModule } from './column/columns.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'postgres',
        url: config.get('DATABASE_URL'),
        autoLoadEntities: true,
        synchronize: true,
      }),
    }),
    AuthModule,
    UsersModule,
    ImageKitModule,
    BoardsModule,
    CardModule,
    ColumnsModule,
  ],
  controllers: [AppController],
  providers: [AppService, ImageKitService],
})
export class AppModule {}
