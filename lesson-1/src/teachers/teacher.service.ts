import { Injectable } from "@nestjs/common";
import { FS } from "../helper/FS.js";


@Injectable()
export class TeacherService {
    constructor(private readonly fs: FS) {}

    
}