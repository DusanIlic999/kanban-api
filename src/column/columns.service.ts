import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ColumnEntity } from './entities/column.entity';
import { Repository } from 'typeorm';
import { BoardsService } from '../boards/boards.service';
import { CreateColumnDto } from './dto/create-column.dto';
import { BoardEntity } from '../boards/entities/board.entity';
import { UpdateColumnDto } from './dto/update-column.dto';

@Injectable()
export class ColumnsService {
  private readonly GAP = 1000;

  constructor(
    @InjectRepository(ColumnEntity)
    private readonly columnRepository: Repository<ColumnEntity>,
    private readonly boardsService: BoardsService,
  ) {}

  async findAllForBoard(boardId: number, userId: number) {
    await this.boardsService.findOne(boardId, userId); // baca 404 ako nije njegov
    return this.columnRepository.find({
      where: { boardId },
      order: { position: 'ASC' },
    });
  }

  async create(dto: CreateColumnDto, userId: number) {
    await this.boardsService.findOne(dto.boardId, userId);

    const last = await this.columnRepository.findOne({
      where: { boardId: dto.boardId },
      order: { position: 'DESC' },
    });

    const column = this.columnRepository.create({
      title: dto.title,
      boardId: dto.boardId,
      position: last ? last.position + this.GAP : this.GAP,
    });
    return this.columnRepository.save(column);
  }

  private async assertColumnAccess(columnId: number, userId: number) {
    const column = await this.columnRepository
      .createQueryBuilder('col')
      .innerJoin(BoardEntity, 'board', 'board.id = col.boardId')
      .where('col.id = :columnId', { columnId })
      .andWhere('board.ownerId = :userId', { userId })
      .getOne();

    if (!column) throw new NotFoundException('Kolona nije pronađena');
    return column;
  }

  async update(columnId: number, dto: UpdateColumnDto, userId: number) {
    const column = await this.assertColumnAccess(columnId, userId);
    Object.assign(column, dto);
    return this.columnRepository.save(column);
  }

  async remove(columnId: number, userId: number) {
    await this.assertColumnAccess(columnId, userId);
    await this.columnRepository.delete(columnId);
  }
}
