import { Module } from '@nestjs/common';
import { GradingScalesModule } from './grading-scales/grading-scales.module.js';
import { PricingTemplatesModule } from './pricing-templates/pricing-templates.module.js';

@Module({
  imports: [PricingTemplatesModule, GradingScalesModule],
})
export class SettingsModule {}
