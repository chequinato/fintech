import { Body, Controller, Post } from '@nestjs/common';
import { IaService } from './ia.service';

class PerguntaIaDto {
  pergunta!: string;
}

@Controller('ia')
export class IaController {
  constructor(private readonly iaService: IaService) {}

  @Post('perguntar')
  async perguntar(@Body() body: PerguntaIaDto) {
    const resposta = await this.iaService.responder(body.pergunta ?? '');
    return { resposta };
  }
}
