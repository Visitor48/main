import { IsArray, IsEnum, IsOptional, IsString } from 'class-validator';
import { NewsStatus } from '@prisma/client';
export class CreateNewsDto { @IsString() slug!: string; @IsString() title!: string; @IsString() excerpt!: string; @IsString() content!: string; @IsArray() tags!: string[]; @IsEnum(NewsStatus) @IsOptional() status?: NewsStatus; }
export class UpdateNewsDto extends CreateNewsDto {}
