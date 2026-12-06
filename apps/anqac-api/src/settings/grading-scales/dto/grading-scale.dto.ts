import { Transform, Type } from 'class-transformer';
import {
  ArrayMaxSize,
  ArrayMinSize,
  IsArray,
  IsBoolean,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Max,
  MaxLength,
  Min,
  ValidateNested,
} from 'class-validator';

const trim = ({ value }: { value: unknown }) => (typeof value === 'string' ? value.trim() : value);
const trimUpper = ({ value }: { value: unknown }) =>
  typeof value === 'string' ? value.trim().toUpperCase() : value;
/** Raw-value boolean parse (implicit conversion would turn "false" into true). */
const strictBoolean = ({ obj, key }: { obj: Record<string, unknown>; key: string }) => {
  const raw = obj[key];
  if (raw === 'true') return true;
  if (raw === 'false') return false;
  return raw;
};

export class GradingRuleDto {
  @Transform(trimUpper)
  @IsString()
  @IsNotEmpty()
  @MaxLength(5)
  grade: string;

  @IsInt()
  @Min(0)
  @Max(100)
  minMark: number;

  @IsInt()
  @Min(0)
  @Max(100)
  maxMark: number;

  @Transform(strictBoolean)
  @IsBoolean()
  isPass: boolean;

  /** Defaults to the rule's index in the array. */
  @IsOptional()
  @IsInt()
  @Min(0)
  sortOrder?: number;
}

export class CreateGradingScaleDto {
  @Transform(trim)
  @IsString()
  @IsNotEmpty()
  @MaxLength(120)
  name: string;

  @Transform(strictBoolean)
  @IsBoolean()
  isDefault = false;

  @IsArray()
  @ArrayMinSize(1)
  @ArrayMaxSize(20)
  @ValidateNested({ each: true })
  @Type(() => GradingRuleDto)
  rules: GradingRuleDto[];
}

/** All optional; no defaults (a PATCH must not silently reset fields). */
export class UpdateGradingScaleDto {
  @IsOptional()
  @Transform(trim)
  @IsString()
  @IsNotEmpty()
  @MaxLength(120)
  name?: string;

  @IsOptional()
  @Transform(strictBoolean)
  @IsBoolean()
  isDefault?: boolean;

  /** When provided, replaces ALL existing rules. */
  @IsOptional()
  @IsArray()
  @ArrayMinSize(1)
  @ArrayMaxSize(20)
  @ValidateNested({ each: true })
  @Type(() => GradingRuleDto)
  rules?: GradingRuleDto[];
}
