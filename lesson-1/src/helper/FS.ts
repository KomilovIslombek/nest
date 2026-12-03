import { Injectable, InternalServerErrorException, NotFoundException } from "@nestjs/common";
import * as fs from "fs/promises"
import * as path from "path";
import { User } from "../common/types.js";

@Injectable()
export class FS {
    private resolvePath(fileName: string): string {
        return path.join(process.cwd(), 'db', fileName);
    }

    async readFile(fileName: string): Promise<User[]> {
        const filePath = this.resolvePath(fileName);
        console.log(`Reading file: ${filePath}`);
        try {
            const fileContent = await fs.readFile(filePath, 'utf-8');
            return JSON.parse(fileContent);
        } catch (error: Error | any) {
        // 'ENOENT' means the file does not exist
        if (error.code === 'ENOENT') {
            throw new NotFoundException(`File "${fileName}" not found`);
        }
            throw new InternalServerErrorException(`Failed to read file: ${error.message}`);
        }
    }

    async writeFile(fileName: string, data: User[]): Promise<void> {
        const filePath = this.resolvePath(fileName);
        console.log(`Writing file: ${filePath}`);
        try {
            await fs.writeFile(filePath, JSON.stringify(data, null, 2), 'utf-8');
        } catch (error: Error | any) {
            throw new InternalServerErrorException(`Failed to write file: ${error.message}`);
        }
    }
}
