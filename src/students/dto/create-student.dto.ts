import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsEmail, IsInt, IsNotEmpty, IsString, Max, Min } from 'class-validator';

export class CreateStudentDto {
    @ApiProperty({ type: String, example: 'María' })
    @IsString()
    @IsNotEmpty()
    firstName: string;

    @ApiProperty({ type: String, example: 'Zambrano' })
    @IsString()
    @IsNotEmpty()
    lastName: string;

    @ApiProperty({ type: String, example: '1312345678' })
    @IsString()
    @IsNotEmpty()
    nationalId: string;

    @ApiProperty({ type: String, format: 'email', example: 'maria.zambrano@live.uleam.edu.ec' })
    @IsEmail()
    email: string;

    @ApiProperty({ type: Number, minimum: 1, example: 20 })
    @IsInt()
    @Min(1)
    age: number;

    @ApiProperty({ type: String, example: 'Software' })
    @IsString()
    @IsNotEmpty()
    career: string;

    @ApiProperty({ type: Number, minimum: 1, maximum: 10, example: 5 })
    @IsInt()
    @Min(1)
    @Max(10)
    semester: number;

    @ApiProperty({ type: Boolean, example: true })
    @IsBoolean()
    isActive: boolean;
}
