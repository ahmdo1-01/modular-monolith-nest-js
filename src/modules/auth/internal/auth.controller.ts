import { Body, Controller, Delete, Inject, Post, Query, Req, Res, UseGuards } from "@nestjs/common";
import {AuthService} from './auth.service'
import { AuthDto } from "./dto/auth.dto";
import type { Response, Request } from "express";
import { JwtAuthGuard } from "./guards/jwt-auth.guard";
import { RolesGuard } from "./guards/roles.guard";
import { Roles } from "./decorators/role.decorator";
import { EMAIL_API } from "../../email/public/email-api.interface";
import type { IEmailApi }  from "../../email/public/email-api.interface";
@Controller('auth')
export class AuthController {
    constructor (
        @Inject(EMAIL_API) private readonly emailApi: IEmailApi,
        private readonly authService: AuthService
    ) {console.log("test")}

    @Post('signup')
    signup(@Body() authDto: AuthDto, @Res({ passthrough: true }) res: Response) {
        this.emailApi.sendEmail({
            to: authDto.email,
            subject: 'Welcome back!',
            body: 'Welcome back to the game brother, we were expecting you >:)'
        })
        return this.authService.signup(authDto, res)
    }

    @Post('signin')
    signin(@Body() authDto: AuthDto, @Res({passthrough: true}) res: Response) {
        return this.authService.signin(authDto, res)
    }

    @Post('signout')
    signout(@Res({passthrough: true}) res: Response, @Req() req: Request) {
        return this.authService.signout(res, req)
    }

    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles("admin")
    @Delete()
    deleteUser(@Query('email') email: string) {
        console.log("test")
        return this.authService.deleteUser(email)
    }
}
