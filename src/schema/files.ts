import { ResponseFormatJSONSchema } from "openai/resources.js";

export const renameFilesSchema: ResponseFormatJSONSchema.JSONSchema = {
    name: "fileRenameList",
    description: "返回旧文件名和新文件名组成的数组，用于文件重命名",
    strict: true,
    schema: {
        type: "array",
        items: {
            type: "object",
            properties: {
                oldFilename: { type: "string", description: "原文件名" },
                newFilename: { type: "string", description: "新文件名" }
            },
            required: ["oldFilename", "newFilename"],
            additionalProperties: false
        }
    }
};