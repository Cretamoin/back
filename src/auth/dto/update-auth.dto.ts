import { PartialType } from '@nestjs/swagger';
import { check } from './create-auth.dto';

export class UpdateAuthDto extends PartialType(check) {}
