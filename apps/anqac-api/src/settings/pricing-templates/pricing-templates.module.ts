import { Module } from '@nestjs/common';
import { PricingTemplatesController } from './pricing-templates.controller.js';
import { PricingTemplatesService } from './pricing-templates.service.js';

@Module({
  controllers: [PricingTemplatesController],
  providers: [PricingTemplatesService],
  exports: [PricingTemplatesService],
})
export class PricingTemplatesModule {}
