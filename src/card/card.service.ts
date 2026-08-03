import { Injectable, NotFoundException } from '@nestjs/common';
import { CardEntity } from './entities/card.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ColumnEntity } from '../column/entities/column.entity';
import { BoardEntity } from '../boards/entities/board.entity';
import { CreateCardDto } from './dto/create-card.dto';
import { MoveCardDto } from './dto/move-card.dto';
import { calculatePosition } from '../common/position.util';
import { UpdateCardDto } from './dto/update-card.dto';
@Injectable()
export class CardService {
  constructor(
    @InjectRepository(CardEntity)
    private readonly cardRepository: Repository<CardEntity>,
  ) {}

  private async assertCardAccess(
    cardId: number,
    userId: number,
  ): Promise<CardEntity> {
    const card = await this.cardRepository
      .createQueryBuilder('card')
      .innerJoin(ColumnEntity, 'col', 'col.id = card.columnId')
      .innerJoin(BoardEntity, 'board', 'board.id = col.boardId')
      .where('card.id = :cardId', { cardId })
      .andWhere('board.ownerId = :userId', { userId })
      .getOne();

    if (!card) throw new NotFoundException('Kartica nije pronađena');
    return card;
  }

  private async assertColumnAccess(columnId: number, userId: number) {
    const column = await this.cardRepository.manager
      .createQueryBuilder(ColumnEntity, 'col')
      .innerJoin(BoardEntity, 'board', 'board.id = col.boardId')
      .where('col.id = :columnId', { columnId })
      .andWhere('board.ownerId = :userId', { userId })
      .getOne();

    if (!column) throw new NotFoundException('Kolona nije pronađena');
    return column;
  }

  async create(dto: CreateCardDto, userId: number) {
    await this.assertColumnAccess(dto.columnId, userId);

    const last = await this.cardRepository.findOne({
      where: { columnId: dto.columnId },
      order: { position: 'DESC' },
    });

    const card = this.cardRepository.create({
      title: dto.title,
      description: dto.description ?? null,
      columnId: dto.columnId,
      position: last ? last.position + 1000 : 1000,
    });
    return this.cardRepository.save(card);
  }

  async move(cardId: number, dto: MoveCardDto, userId: number) {
    const card = await this.assertCardAccess(cardId, userId);
    await this.assertColumnAccess(dto.columnId, userId);

    const [before, after] = await Promise.all([
      dto.beforeId
        ? this.cardRepository.findOneBy({
            id: dto.beforeId,
            columnId: dto.columnId,
          })
        : null,
      dto.afterId
        ? this.cardRepository.findOneBy({
            id: dto.afterId,
            columnId: dto.columnId,
          })
        : null,
    ]);

    card.columnId = dto.columnId;
    card.position = calculatePosition(before, after);
    return this.cardRepository.save(card);
  }

  // card.service.ts
  async update(cardId: number, dto: UpdateCardDto, userId: number) {
    const card = await this.assertCardAccess(cardId, userId);
    Object.assign(card, dto);
    return this.cardRepository.save(card);
  }

  async remove(cardId: number, userId: number) {
    await this.assertCardAccess(cardId, userId);
    await this.cardRepository.delete(cardId);
  }
}
