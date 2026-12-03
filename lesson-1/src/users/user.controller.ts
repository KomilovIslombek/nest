import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post } from "@nestjs/common";
import { UserService } from "./user.service.js";
import { UserDto } from "../dto/user.dto.js";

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
    createUser(@Body() body: UserDto) {
        // console.log("Received user data:", body);
        return this.userService.createUser(body);
    }

    @Patch(":id")
    updateUser(@Param("id", ParseIntPipe) id: number, @Body() body: UserDto) {
        return this.userService.updateUser(id, body);
    }

    @Delete(":id")
    deleteUser(@Param("id", ParseIntPipe) id: number) {
        return this.userService.deleteUser(id);
    }
}