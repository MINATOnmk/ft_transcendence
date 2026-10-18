import { IsNotEmpty, IsString,IsEmail, MinLength, IsOptional } from "class-validator";

export class RegisterDto {
    
    @IsEmail({}, { message: 'Invalid email address provided.' })
    email : string;

    @IsString({message : "Invalid password provided"})
    @MinLength(8, {message : "password must be at least 8 characters"}) 
    password : string;

    @IsString()
    @IsNotEmpty()
    firstName: string;

    @IsString()
    @IsNotEmpty()
    lastName: string;

    @IsOptional()
    @IsString()
    phone?: string;
}
