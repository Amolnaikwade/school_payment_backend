import { Body, Controller, Post, HttpCode } from '@nestjs/common';
import { WebhookService } from './webhook.service';
import { WebhookDto } from './dto/webhook.dto';

@Controller()
export class WebhookController {
  constructor(private svc: WebhookService) {}

  @Post('webhook')
  @HttpCode(200)
  async handle(@Body() payload: WebhookDto) {
    await this.svc.process(payload);
    return { ok: true };
  }
}
