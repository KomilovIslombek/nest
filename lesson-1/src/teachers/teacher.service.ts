import { ConflictException, Injectable, NotFoundException } from "@nestjs/common";
import { FS } from "../helper/FS.js";
import { Teacher } from "../common/types.js";
import { UpdateTeacherDto } from "../dto/teacher.dto.js";


@Injectable()
export class TeacherService {
    constructor(private readonly fs: FS) {}

    async getTeacherById(id: number) {
        const teachers = await this.fs.readFile<Teacher>("teachers.json")
        const teacher = teachers.find((t) => t.id === id)
        if (!teacher) {
            throw new NotFoundException(`Teacher with id ${id} not found`);
        }
        return teacher;
    }

    async getTeachers() {
        const teachers = await this.fs.readFile<Teacher>("teachers.json")

        return teachers;
    }    

    async createTeacher(teacher: Teacher) {
        const teachers: Teacher[] = await this.fs.readFile<Teacher>("teachers.json")
        
        if (teachers.some(t => t.fullname.toLocaleLowerCase() === teacher.fullname.toLocaleLowerCase())) {
            throw new ConflictException("Teacher with this fullname already exists");
        }

        teacher.id = (teachers.at(-1)?.id ?? 0) + 1;
        teachers.push(teacher);

        await this.fs.writeFile("teachers.json", teachers);
        return {
            message: "Teacher created successfully",
            data: teacher
        };
    }

    async updateTeacher(id: number, dto: UpdateTeacherDto) {
        const teachers: Teacher[] = await this.fs.readFile<Teacher>("teachers.json")
        const teacher = teachers.find((t) => t.id === id);
        if(!teacher) {
            throw new NotFoundException(`Teacher with id ${id} not found`);
        }

        if(dto.fullname && teachers.some(t => t.fullname.toLocaleLowerCase() === dto?.fullname?.toLocaleLowerCase() && t.id !== id)) {
            throw new ConflictException("Teacher with this fullname already exists");
        }

        teacher.fullname = dto.fullname ?? teacher.fullname;
        teacher.subject = dto.subject ?? teacher.subject;
        teacher.experience = dto.experience ?? teacher.experience;
        
        await this.fs.writeFile("teachers.json", teachers);
        return {
            message: "Teacher updated successfully",
            data: teacher
        };
    }

    async deleteTeacher(id: number) {
        const teachers: Teacher[] = await this.fs.readFile<Teacher>("teachers.json")
        const index = teachers.findIndex((t) => t.id === id);
        if (index === -1) {
            throw new NotFoundException(`Teacher with id ${id} not found`);
        }
        teachers.splice(index, 1);
        await this.fs.writeFile("teachers.json", teachers);
        return {
            message: "Teacher deleted successfully"
        };
    }
}