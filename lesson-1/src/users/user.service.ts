import { Injectable, NotFoundException } from "@nestjs/common";
import { FS } from "../helper/FS.js";
import { User } from "../common/types.js";
import { UserDto } from "../dto/user.dto.js";

@Injectable()
export class UserService {
    constructor(private readonly fs: FS) {}

    async getUserById(id: number) {
        let data: User[] = await this.fs.readFile<User>("users.json");
        let user = data.find((user) => user.id === id)
        if(!user) {
            throw new NotFoundException(`User with id ${id} not found`);
        }

        delete user.password;
        return user;
    }

    async getUsers() {
        let data: User[] = await this.fs.readFile<User>("users.json");
        data = data.map((user) => {
            delete user.password;
            return user;
        });

        return data;
    }    

    async createUser(user: User) {
        let data: User[] = await this.fs.readFile<User>("users.json");
        user.id = (data.at(-1)?.id ?? 0) + 1;
        data.push(user);
        await this.fs.writeFile("users.json", data);
        return {
            message: "User created successfully"
        };
    }

    async updateUser(id: number, user: UserDto) {
        let data: User[] = await this.fs.readFile<User>("users.json");
        let index = data.findIndex((user) => user.id === id);
        if(index === -1) {
            throw new NotFoundException(`User with id ${id} not found`);
        }
        data[index] = { ...data[index], ...user };
        await this.fs.writeFile("users.json", data);
        return {
            message: "User updated successfully"
        };
    }

    async deleteUser(id: number) {
        let data: User[] = await this.fs.readFile<User>("users.json");
        let index = data.findIndex((user) => user.id === id);
        if(index === -1) {
            throw new NotFoundException(`User with id ${id} not found`);
        }
        data.splice(index, 1);
        await this.fs.writeFile("users.json", data);
        return {
            message: "User deleted successfully"
        };
    }
}