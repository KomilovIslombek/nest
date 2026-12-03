import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post } from "@nestjs/common";
import { TeacherService } from "./teacher.service.js";
import { TeacherDto, UpdateTeacherDto } from "../dto/teacher.dto.js";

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

    @Patch(":id")
    async updateTeacher(@Param("id", ParseIntPipe) id: number, @Body() body: UpdateTeacherDto) {
        return await this.teacherService.updateTeacher(id, body);
    }

    @Delete(":id")
    async deleteTeacher(@Param("id", ParseIntPipe) id: number) {
        return await this.teacherService.deleteTeacher(id);
    }
}