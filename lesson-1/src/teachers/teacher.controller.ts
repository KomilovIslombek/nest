import { Body, Controller, Get, Post } from "@nestjs/common";
import { TeacherService } from "./teacher.service.js";
import { TeacherDto } from "../dto/teacher.dto.js";

@Controller("teachers")
export class TeacherController {
    constructor(private readonly teacherService: TeacherService) {}

    @Get()
    async getTeachers() {
        return await this.teacherService.getTeachers();
    }

    @Post()
    async createTeacher(@Body() body: TeacherDto) {
        return await this.teacherService.createTeacher(body);
    }
}