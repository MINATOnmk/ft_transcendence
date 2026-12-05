import { IsString, IsUUID, IsBoolean, IsNotEmpty, MaxLength } from 'class-validator';
import { Transform } from 'class-transformer';


export class JoinRoomDto 
{
  @IsUUID()
  chatID: string;
}

export class SendMessageDto {

  @IsUUID()
  chatID: string;

  // trim so a message with only spaces is refused
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @IsNotEmpty()
  @MaxLength(2000)
  text: string;

}

export class TypingDto 
{
  @IsUUID()
  chatID: string;

  @IsBoolean()
  isTyping: boolean;
}
