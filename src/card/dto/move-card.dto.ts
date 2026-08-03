import { IsInt, IsOptional } from 'class-validator';

export class MoveCardDto {
  @IsInt()
  columnId!: number;

  @IsOptional()
  @IsInt()
  beforeId?: number;

  @IsOptional()
  @IsInt()
  afterId?: number;
}
