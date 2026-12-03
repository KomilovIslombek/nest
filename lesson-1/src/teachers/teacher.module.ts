import { Module } from "@nestjs/common";
import { TeacherService } from "./teacher.service.js";
import { FS } from "../helper/FS.js";
import { TeacherController } from "./teacher.controller.js";


@Module({
    controllers: [TeacherController],
    providers: [TeacherService, FS]
})

export class TeacherModule {}