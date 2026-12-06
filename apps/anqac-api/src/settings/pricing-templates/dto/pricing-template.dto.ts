import { Transform, Type } from 'class-transformer';
import {
  ArrayMaxSize,
  IsArray,
  IsBoolean,
  IsIn,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
  Max,
  MaxLength,
  Min,
  ValidateNested,
} from 'class-validator';

export const CURRENCIES = ['USD', 'LKR'] as const;
export type CurrencyCode = (typeof CURRENCIES)[number];

/** Upper bound for Decimal(10,2) columns. */
const MAX_AMOUNT = 99_999_999.99;
const trim = ({ value }: { value: unknown }) => (typeof value === 'string' ? value.trim() : value);

/**
 * Reads booleans from the *raw* value: the global ValidationPipe uses implicit
 * conversion, which would turn the string "false" into `true`.
 */
const strictBoolean = ({ obj, key }: { obj: Record<string, unknown>; key: string }) => {
  const raw = obj[key];
  if (raw === 'true') return true;
  if (raw === 'false') return false;
  return raw;
};

export class InstallmentDto {
  @IsInt()
  @Min(1)
  @Max(120)
  monthNumber: number;

  @IsNumber({ maxDecimalPlaces: 2, allowNaN: false, allowInfinity: false })
  @IsPositive()
  @Max(MAX_AMOUNT)
  amount: number;

  @IsOptional()
  @Transform(trim)
  @IsString()
  @MaxLength(60)
  label?: string;
}

export class CreatePricingTemplateDto {
  @Transform(trim)
  @IsString()
  @IsNotEmpty()
  @MaxLength(120)
  name: string;

  @IsIn(CURRENCIES)
  currency: CurrencyCode = 'USD';

  @IsNumber({ maxDecimalPlaces: 2, allowNaN: false, allowInfinity: false })
  @IsPositive()
  @Max(MAX_AMOUNT)
  perStudentFee: number;

  @Transform(strictBoolean)
  @IsBoolean()
  isInstallment = true;

  @IsOptional()
  @Transform(trim)
  @IsString()
  @MaxLength(1000)
  description?: string;

  @IsArray()
  @ArrayMaxSize(60)
  @ValidateNested({ each: true })
  @Type(() => InstallmentDto)
  installments: InstallmentDto[] = [];
}

/** All optional; no defaults (a PATCH must not silently reset fields). */
export class UpdatePricingTemplateDto {
  @IsOptional()
  @Transform(trim)
  @IsString()
  @IsNotEmpty()
  @MaxLength(120)
  name?: string;

  @IsOptional()
  @IsIn(CURRENCIES)
  currency?: CurrencyCode;

  @IsOptional()
  @IsNumber({ maxDecimalPlaces: 2, allowNaN: false, allowInfinity: false })
  @IsPositive()
  @Max(MAX_AMOUNT)
  perStudentFee?: number;

  @IsOptional()
  @Transform(strictBoolean)
  @IsBoolean()
  isInstallment?: boolean;

  @IsOptional()
  @Transform(trim)
  @IsString()
  @MaxLength(1000)
  description?: string;

  /** When provided, replaces ALL existing installments. */
  @IsOptional()
  @IsArray()
  @ArrayMaxSize(60)
  @ValidateNested({ each: true })
  @Type(() => InstallmentDto)
  installments?: InstallmentDto[];

  @IsOptional()
  @Transform(strictBoolean)
  @IsBoolean()
  isActive?: boolean;
}

export class ListPricingTemplatesQueryDto {
  @IsOptional()
  @Transform(strictBoolean)
  @IsBoolean()
  isActive?: boolean;
}
