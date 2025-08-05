import { Body, Controller, Get, Post } from '@nestjs/common';
import { AppService } from './app.service';
import { ICreateUserRequest } from './apirequest.dto';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) { }

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }
  @Post("post-ai-request")
  PostAIRequest(@Body() body: ICreateUserRequest): any {
    return this.appService.PostAIRequest(body);
  }
  // @Post("get-ai-response")
  // GetAiResponse(@Body() body:any): any {
  //   console.log("---------api--------controller---");
  //   return this.appService.GetAiResponse(body);
  // }
}
