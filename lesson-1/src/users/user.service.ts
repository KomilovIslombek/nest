import { Injectable, NotFoundException } from "@nestjs/common";
import { FS } from "../helper/FS.js";
import { User } from "../common/types.js";

@Injectable()
export class UserService {
    constructor(private readonly fs: FS) {}

    async getUserById(id: number) {
        let data: User[] = await this.fs.readFile("users.json");
        let user = data.find((user) => user.id === id)
        if(!user) {
            throw new NotFoundException(`User with id ${id} not found`);
        }

        return user;
    }

    async getUsers() {
        let data: User[] = await this.fs.readFile("users.json");
        data = data.map((user) => {
            delete user.password;
            return user;
        });

        return data;
    }    

    async createUser(user: User) {
        let data: User[] = await this.fs.readFile("users.json");
        user.id = data.length + 1;
        data.push(user);
        await this.fs.writeFile("users.json", data);
        return true;
    }
}