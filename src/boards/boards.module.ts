// src/boards/boards.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BoardsController } from './boards.controller';
import { BoardsService } from './boards.service';
import { BoardEntity } from './entities/board.entity';
import { ColumnEntity } from '../column/entities/column.entity';
import { CardEntity } from '../card/entities/card.entity';

@Module({
  imports: [TypeOrmModule.forFeature([BoardEntity, ColumnEntity, CardEntity])],
  controllers: [BoardsController],
  providers: [BoardsService],
  exports: [BoardsService],
})
export class BoardsModule {}
