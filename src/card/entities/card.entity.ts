import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { ColumnEntity } from '../../column/entities/column.entity';

@Entity()
export class CardEntity {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  title!: string;

  @Column({ type: 'text', nullable: true })
  description!: string | null;

  @Column({ type: 'double precision' })
  position!: number;

  @ManyToOne(() => ColumnEntity, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'columnId' })
  column!: ColumnEntity;

  @Column()
  columnId!: number;

  @CreateDateColumn()
  createdAt!: Date;
}
