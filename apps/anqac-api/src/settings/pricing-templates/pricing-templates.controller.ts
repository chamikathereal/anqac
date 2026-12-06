import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { Roles } from '../../auth/decorators/roles.decorator.js';
import { AdminRole } from '../../generated/prisma-global/index.js';
import {
  CreatePricingTemplateDto,
  ListPricingTemplatesQueryDto,
  UpdatePricingTemplateDto,
} from './dto/pricing-template.dto.js';
import { PricingTemplatesService } from './pricing-templates.service.js';

/** Reads: any authenticated admin (STAFF needs them for batches). Writes: SUPER_ADMIN / ADMIN. */
@Controller('erp/settings/pricing-templates')
export class PricingTemplatesController {
  constructor(private readonly service: PricingTemplatesService) {}

  @Get()
  findAll(@Query() query: ListPricingTemplatesQueryDto) {
    return this.service.findAll(query);
  }

  @Get(':id')
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.service.findOne(id);
  }

  @Post()
  @Roles(AdminRole.SUPER_ADMIN, AdminRole.ADMIN)
  create(@Body() dto: CreatePricingTemplateDto) {
    return this.service.create(dto);
  }

  @Patch(':id')
  @Roles(AdminRole.SUPER_ADMIN, AdminRole.ADMIN)
  update(@Param('id', ParseUUIDPipe) id: string, @Body() dto: UpdatePricingTemplateDto) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  @Roles(AdminRole.SUPER_ADMIN, AdminRole.ADMIN)
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.service.remove(id);
  }
}
