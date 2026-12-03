import { Body, Controller, Get, Param, ParseIntPipe, Post } from "@nestjs/common";
import { UserService } from "./user.service.js";
import type { User } from "../common/types.js";

@Controller("/users")
export class UserController {
    constructor(private readonly userService: UserService) {}

    @Get(":id")
    getUserById(@Param("id", ParseIntPipe) id: number) {
        return this.userService.getUserById(id);
    }

    @Get()
    getUsers() {
        return this.userService.getUsers();
    }

    @Post()
    createUser(@Body() body: User) {
        console.log("Received user data:", body);
        // return this.userService.createUser(body);
    }
}