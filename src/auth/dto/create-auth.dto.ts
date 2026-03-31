// dto/hello.dto.ts
import { ApiProperty } from '@nestjs/swagger';

export class check {
  @ApiProperty()
  identifiant: string;
  pwd: string;
}