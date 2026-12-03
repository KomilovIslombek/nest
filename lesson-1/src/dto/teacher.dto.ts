import { IsInt, IsNotEmpty, IsOptional, IsString, Min } from "class-validator";

export class TeacherDto {
    @IsString()
    @IsNotEmpty()
    fullname: string;

    @IsString()
    @IsNotEmpty()
    subject: string;

    @IsInt()
    @Min(0)
    experience: number;
}


export class UpdateTeacherDto {
    @IsString()
    @IsNotEmpty()
    @IsOptional()
    fullname?: string;

    @IsString()
    @IsNotEmpty()
    @IsOptional()
    subject?: string;

    @IsInt()
    @Min(0)
    @IsOptional()
    experience?: number;
}