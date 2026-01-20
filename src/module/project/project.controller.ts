import { Body, Controller, Get, Param, Post, Put } from '@nestjs/common';
import { ProjectService } from './project.service';
import { ProjectEntity } from '../../db/index';
import { ProjectCreateDto } from './dto/project.create.dto';
import { ProjectUpdateDto } from './dto/project.update.dto';

@Controller('projects')
export class ProjectController {
  constructor(private readonly projectService: ProjectService) { }

  @Get()
  async getAll(): Promise<ProjectEntity[]> {
    return this.projectService.getAll();
  }

  @Get(':slug')
  async getBySlug(@Param('slug') slug: string): Promise<ProjectEntity | null> {
    return this.projectService.getOne(slug);
  }

  @Post()
  async create(@Body() dto: ProjectCreateDto): Promise<ProjectEntity | null> {
    return this.projectService.save(dto);
  }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() dto: ProjectUpdateDto,
  ): Promise<boolean> {
    return this.projectService.update(id, dto);
  }
}
