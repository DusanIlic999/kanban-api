import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import type { JwtUser } from '../auth/decorators/current-user.decorator';
import { ColumnsService } from './columns.service';
import { CreateColumnDto } from './dto/create-column.dto';

@UseGuards(JwtAuthGuard)
@Controller('columns')
export class ColumnsController {
  constructor(private readonly columnsService: ColumnsService) {}

  @Get('board/:boardId')
  findAllForBoard(
    @Param('boardId', ParseIntPipe) boardId: number,
    @CurrentUser() user: JwtUser,
  ) {
    return this.columnsService.findAllForBoard(boardId, user.userId);
  }

  @Post()
  create(@Body() dto: CreateColumnDto, @CurrentUser() user: JwtUser) {
    return this.columnsService.create(dto, user.userId);
  }
}
