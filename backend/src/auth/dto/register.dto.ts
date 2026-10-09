import { IsNotEmpty, IsString,IsEmail, MinLength } from "class-validator";

export class RegisterDto {
    
    @IsEmail({}, { message: 'Invalid email address provided.' })
    email : string;

    @IsString({message : "Invalid password provided"})
    @MinLength(6, {message : "password must be at least 6 characters"}) 
    password : string;
}
