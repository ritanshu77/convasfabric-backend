import { ConsoleLogger, HttpException, HttpStatus, Injectable } from '@nestjs/common';
import axios, { AxiosError } from 'axios';
import { ICreateUserRequest } from './apirequest.dto';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World!...testing';
  }
  async PostAIRequest(body: ICreateUserRequest): Promise<any> {
    try {
      let webhookUrl = process.env.N8N_WEBHOOK_URL
      if (!webhookUrl) {
        throw new Error('N8N_WEBHOOK_URL is not defined in .env file');
      }
      console.log("----webhookUrl-------",webhookUrl)
      const response = await axios.post(
        webhookUrl,
        body,
        {
          headers: {
            'Content-Type': 'application/json',
          },
        },
      );
      console.log("-------response.data?.[0]----------",JSON.stringify(response.data?.[0]));
      return response.data?.[0];

    } catch (error) {
      if (axios.isAxiosError(error)) {
        const axiosError = error as AxiosError;

        console.error('Axios Error:', {
          message: axiosError.message,
          status: axiosError.response?.status,
          data: axiosError.response?.data,
        });

        throw new HttpException(
          {
            message: 'Failed to fetch response from AI engine',
            details: axiosError.response?.data || 'No response body',
          },
          axiosError.response?.status || HttpStatus.BAD_GATEWAY,
        );
      } else {
        console.error('Unexpected Error:', error);

        throw new HttpException(
          {
            message: 'Unexpected error occurred',
          },
          HttpStatus.INTERNAL_SERVER_ERROR,
        );
      }
    }
  }
  async GetAiResponse(body:any):Promise<any>{
    try{
      console.log()
      return body

    }catch(error){
      console.log(error)
    }
  }


}
