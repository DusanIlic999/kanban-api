import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { CreateBoardDto } from './dto/create-board.dto';
import { UpdateBoardDto } from './dto/update-board.dto';
import { BoardEntity } from './entities/board.entity';
import { ColumnEntity } from '../column/entities/column.entity';
import { CardEntity } from '../card/entities/card.entity';

@Injectable()
export class BoardsService {
  constructor(
    @InjectRepository(BoardEntity)
    private readonly boardRepository: Repository<BoardEntity>,
    @InjectRepository(ColumnEntity)
    private readonly columnRepository: Repository<ColumnEntity>,
    @InjectRepository(CardEntity)
    private readonly cardRepository: Repository<CardEntity>,
  ) {}

  findAllForUser(userId: number) {
    return this.boardRepository.find({
      where: { ownerId: userId },
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: number, userId: number) {
    const board = await this.boardRepository.findOne({
      where: { id, ownerId: userId },
    });
    if (!board) throw new NotFoundException('Board nije pronađen');
    return board;
  }

  create(dto: CreateBoardDto, userId: number) {
    const board = this.boardRepository.create({ ...dto, ownerId: userId });
    return this.boardRepository.save(board);
  }

  async update(id: number, dto: UpdateBoardDto, userId: number) {
    const board = await this.findOne(id, userId); // već baca 404 ako nije njegov
    Object.assign(board, dto);
    return this.boardRepository.save(board);
  }

  async remove(id: number, userId: number) {
    const result = await this.boardRepository.delete({ id, ownerId: userId });
    if (!result.affected) throw new NotFoundException('Board nije pronađen');
  }

  async getFullBoard(boardId: number, userId: number) {
    const board = await this.findOne(boardId, userId);

    const columns = await this.columnRepository.find({
      where: { boardId },
      order: { position: 'ASC' },
    });

    if (columns.length === 0) {
      return { ...board, columns: [] };
    }

    const cards = await this.cardRepository.find({
      where: { columnId: In(columns.map((c) => c.id)) },
      order: { position: 'ASC' },
    });

    return {
      ...board,
      columns: columns.map((col) => ({
        ...col,
        cards: cards.filter((card) => card.columnId === col.id),
      })),
    };
  }
}
