import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  cretamoin(): string {
    return 'Here we are';
  }
}
