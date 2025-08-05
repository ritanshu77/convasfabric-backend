import { IsNotEmpty, IsString } from "class-validator";

export class ICreateUserRequest {
  @IsString()
  @IsNotEmpty({ message: 'category is required' })
  category: string;
}