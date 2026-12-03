import { Body, Controller, Get, Param, ParseIntPipe, Post } from "@nestjs/common";
import { TeacherService } from "./teacher.service.js";
import { TeacherDto } from "../dto/teacher.dto.js";

@Controller("teachers")
export class TeacherController {
    constructor(private readonly teacherService: TeacherService) {}

    @Get(":id")
    async getTeacherById(@Param("id", ParseIntPipe) id: number) {
        return await this.teacherService.getTeacherById(id);
    }

    @Get()
    async getTeachers() {
        return await this.teacherService.getTeachers();
    }

    @Post()
    async createTeacher(@Body() body: TeacherDto) {
        return await this.teacherService.createTeacher(body);
    }
}