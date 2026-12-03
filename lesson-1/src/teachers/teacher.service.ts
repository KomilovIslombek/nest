import { Injectable } from "@nestjs/common";
import { FS } from "../helper/FS.js";
import { Teacher } from "../common/types.js";


@Injectable()
export class TeacherService {
    constructor(private readonly fs: FS) {}

    async getTeachers() {
        const teachers = await this.fs.readFile<Teacher>("teachers.json")
        if(!teachers) {
            return [];
        }

        return teachers;
    }    
}