import { Exclude } from 'class-transformer';
import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('users')
export class UserEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ unique: true })
  email!: string;

  @Column({ unique: true })
  username!: string;

  @Exclude()
  @Column()
  passwordHash!: string;

  @Column({ type: 'text', nullable: true })
  bio?: string;

  @Column()
  displayName!: string;

  @Column({ type: 'text', nullable: true })
  avatarUrl: string | null = null;

  @Column({ type: 'text', nullable: true })
  avatarFileId: string | null = null;

  @Column({ default: false })
  isEmailVerified!: boolean;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}
