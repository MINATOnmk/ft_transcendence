import { IsString, IsUUID, IsBoolean, IsNotEmpty } from 'class-validator';


export class JoinRoomDto 
{
  @IsUUID()
  chatID: string;
}

export class SendMessageDto {

  @IsUUID()
  chatID: string;

  @IsString()
  @IsNotEmpty()
  text: string;

}

export class TypingDto 
{
  @IsUUID()
  chatID: string;

  @IsBoolean()
  isTyping: boolean;
}