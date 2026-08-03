import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserEntity } from './user.entity';
import { UsersController } from './users.controller';
import { ImageKitModule } from '../imagekit/imagekit.module';

@Module({
  imports: [TypeOrmModule.forFeature([UserEntity]), ImageKitModule],
  providers: [UsersService],
  exports: [UsersService],
  controllers: [UsersController],
})
export class UsersModule {}
