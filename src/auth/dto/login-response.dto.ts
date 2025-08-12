import { ApiProperty } from "@nestjs/swagger";
import { LoginDto } from "./login.dto";

export class LoginResponseDto {
  @ApiProperty({ example: true })
  success: boolean;

  @ApiProperty({ example: 'Login Successful' })
  message: string;

  @ApiProperty({ type: () => LoginDto })
  data: LoginDto;

  @ApiProperty({
    example:
      'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MTIsIm5hbWUiOiJTdXBjYXJ0IiwiZW1haWwiOiJzdXBhY2FydEBnbWFpbC5jb20iLCJwaG9uZSI6IjU1NS01NTUtNTU1NSIsImlhdCI6MTc1NDk4MDY0Nn0.n3BdwbMiChc9LoZLTgr--m2o4_9AB29QWba3MrdfJUQ',
  })
  access_token: string;
}
