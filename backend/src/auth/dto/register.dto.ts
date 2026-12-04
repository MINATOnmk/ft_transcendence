import { IsPhone } from "@/common/validation-rules.js";
import { IsNotEmpty, IsString,IsEmail, MinLength, IsOptional, Length, MaxLength } from "class-validator";

export class RegisterDto {
    
    @IsEmail({}, { message: 'Invalid email address provided.' })
    email : string;

    @IsString({message : "Invalid password provided"})
    @MinLength(8, {message : "password must be at least 8 characters"})
		@MaxLength(50, {message : "password must be at most 50 characters"})
    password : string;

    @IsString()
    @IsNotEmpty()
		@Length(1, 50, { message: "firstName must be between 1 and 50 characters" })
    firstName: string;

    @IsString()
    @IsNotEmpty()
		@Length(1, 50, { message: "lastName must be between 1 and 50 characters" })
    lastName: string;

    @IsOptional()
    @IsString()
		@IsPhone()
    phone?: string;
}
