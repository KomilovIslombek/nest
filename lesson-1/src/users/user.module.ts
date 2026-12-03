import { Module } from "@nestjs/common";
import { UserService } from "./user.service.js";
import { UserController } from "./user.controller.js";
import { FS } from "../helper/FS.js";

@Module({
    controllers: [UserController],
    providers: [UserService, FS]
})

export class UserModule {}