import {
  IsEnum,
  IsMobilePhone,
  IsNotEmpty,
  IsOptional,
  IsString,
  MinLength,
} from 'class-validator';
import { Roles } from '../../../../generated/prisma/enums.js';

export class RegisterDto {
  @IsString()
  @IsNotEmpty()
  @MinLength(3)
  fullname: string;

  @IsMobilePhone('uz-UZ')
  phone: string;

  @IsString()
  @IsNotEmpty()
  @MinLength(6)
  password: string;

  @IsOptional()
  @IsEnum(Roles)
  role?: Roles;
}
