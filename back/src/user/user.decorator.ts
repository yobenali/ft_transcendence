import { createParamDecorator, ExecutionContext } from '@nestjs/common';

export const GetUser = createParamDecorator(
  (data: string | undefined,ctx: ExecutionContext) => {
    try{
      const request = ctx.switchToHttp().getRequest();
      const userId = request.user;
      // console.log('====>', {userId})
      return userId;

    }catch(e){
      console.log(e.message)
    }
    
  },
);