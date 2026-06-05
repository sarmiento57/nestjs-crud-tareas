import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  NotFoundException,
} from '@nestjs/common';
import { TaskService } from './task.service';
import type { Task } from '@prisma/client';

@Controller('task')
export class TaskController {
  constructor(private taskService: TaskService) {}

  @Get()
  async getAllTask() {
    return this.taskService.getAllTask();
  }

  @Get(':id')
  async getTaskById(@Param('id') id: string) {
    const tasKFound = await this.taskService.getTaskById(Number(id));
    if (!tasKFound) throw new NotFoundException('No se encontro la tarea');
    return tasKFound;
  }

  @Post()
  async createTask(@Body() data: Task) {
    try {
      return await this.taskService.createTask(data);
    } catch (error) {
      throw new NotFoundException(error);
    }
  }

  @Put(':id')
  async updateTask(@Param('id') id: string, @Body() data: Task) {
    try {
      return await this.taskService.updateTask(Number(id), data);
    } catch (error) {
      throw new NotFoundException('Error: No se encontro la tarea');
    }
  }

  @Delete(':id')
  async deleteTask(@Param('id') id: string) {
    try {
      return await this.taskService.deleteTask(Number(id));
    } catch (error) {
      throw new NotFoundException(error);
    }
  }
}
