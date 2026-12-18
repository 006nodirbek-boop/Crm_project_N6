import { Module } from "@nestjs/common";
import { MailerModule } from "@nestjs-modules/mailer"
import { join } from "path";
import { HandlebarsAdapter } from '@nestjs-modules/mailer/adapters/handlebars.adapter';
import { EmailService } from "./email.service";

@Module({
    imports:[
        MailerModule.forRoot({
            transport:{
                service:"gmail",
                auth:{
                    user: "01.02.nodirbek@gmail.com",
                    pass: "pjkpnqnxjuiwrdtm"
                }
            },
            defaults:{
                from:"N6 <01.02.nodirbek@gmail.com>"
            },
            template:{
                dir: join(process.cwd(), "src","templates"),
                adapter: new HandlebarsAdapter()
            }
        })
    ],
    providers:[EmailService],
    exports: [EmailService]
})

export class EmailModule{}