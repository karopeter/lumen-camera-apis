import { createParamDecorator } from "@nestjs/common";
export const GetUser = createParamDecorator((field, ctx) => {
    const user = ctx.switchToHttp().getRequest().user;
    return field ? user?.[field] : user;
});
//# sourceMappingURL=get-user.decorator.js.map