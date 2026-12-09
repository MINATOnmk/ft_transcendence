import { IsString, IsUUID, IsNotEmpty, MaxLength } from 'class-validator';
import { Transform } from 'class-transformer';


export class JoinRoomDto 
{
  @IsUUID()
  chatID: string;
}

export class SendMessageDto {

  @IsUUID()
  chatID: string;

  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @IsNotEmpty()
  @MaxLength(2000)
  text: string;

}
