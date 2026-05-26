import { Controller, Get, Header, Req, Res } from '@nestjs/common';
import { AppService } from './app.service';
import type { Request, Response } from 'express';

@Controller('/app')
export class AppController {
  constructor(private readonly appService: AppService) { }
  @Get(':id')
  fetchReq(@Req() req: Request, @Res() res: Response) {
    const headers = req.headers;
    const { id } = req.params;
    const reqQuery = req.query;
    const userAgent = req.get('User-agent');

    res.status(200).json({
      headers,
      id,
      reqQuery,
      userAgent
    });
  }
}
