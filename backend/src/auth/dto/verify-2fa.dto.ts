import { IsNotEmpty, IsString, Length } from "class-validator";


export class Verify2FADto {

    @IsString()
    @IsNotEmpty()
    tempToken : string;
    
    // i have to check if 6 digits
    @IsString()
    @Length(6, 6)
    code : string;
}