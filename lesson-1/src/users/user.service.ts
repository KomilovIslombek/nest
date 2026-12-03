import { Injectable } from "@nestjs/common";
import { FS } from "../helper/FS.js";
import { User } from "../common/types.js";

@Injectable()
export class UserService {
    constructor(private readonly fs: FS) {}

    async getUsers() {
        let data: User[] = await this.fs.readFile("users.json");
        data = data.map((user) => {
            delete user.password;
            return user;
        });

        return data;
    }    
}