import { IsString, MinLength, MaxLength } from "class-validator"


export class ChangePasswordDto {

    @IsString()
    currentPassword : string;
    
    @IsString()

    @MinLength(8, {message : "password must be at least 8 characters"})
		@MaxLength(50, {message : "password must be at most 50 characters"})
    newPassword : string;
}