import { IsInt, IsNotEmpty, IsString, Min } from "class-validator";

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