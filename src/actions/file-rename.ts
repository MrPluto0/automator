import { OpenAIService } from "@/core/ai";
import { renameFilesSchema } from "@/schema/files";
import { getFileList, renameFile } from "@/utils/file";
import { log } from "@/utils/log";
import inquirer from "inquirer";
import path from "path";

export async function renameFiles(folderPath: string, prompt: string) {
    try {
        const aiSerivce = OpenAIService.getInstance();
        const filepaths = await getFileList(folderPath)
        const filenames = filepaths.map((fp) => path.basename(fp))

        log.success(`已读取目标文件夹"${folderPath}"的文件列表：`)
        log.info(JSON.stringify(filenames, undefined, 2))

        const loading = log.loading("正在进行AI对话与解析")
        const result = await aiSerivce.chat({
            prompt: `请你按照规则<${prompt}>来重命名下面的文件名称，严格满足该规则，旧文件名保持不变，你只需要给出新文件名：\n${filenames}`,
            response_format: {
                type: "json_schema",
                json_schema: renameFilesSchema
            }
        })
        const newFilenames = JSON.parse(result.content || "[]")

        loading.success("格式化后各个文件名称如下：")
        log.info(newFilenames)

        const { confirm } = await inquirer.prompt({
            type: 'confirm',
            name: 'confirm',
            message: '确认应用以上重命名操作吗？',
            default: true,
        });

        if (!confirm) {
            log.warn('操作已取消');
            return;
        }

        // 执行重命名
        for (const { oldFilename, newFilename } of newFilenames) {
            try {
                await renameFile(path.join(folderPath, oldFilename), newFilename);
            } catch (error) {
                log.error(`重命名失败: ${oldFilename} -> ${newFilename}, ${error}`);
            }
        }
        log.success('重命名已完成！');
    } catch (err) {
        log.error('重命名失败:', err);
    }
}


export const fileRenameAction = {
    name: 'file-rename',
    description: '根据描述批量重命名指定目录内的文件',
    execute: async () => {
        const { dir } = await inquirer.prompt({
            type: 'input',
            name: 'dir',
            message: '请输入目标文件夹路径：',
            validate: (input) => (input ? true : '不能为空'),
        });

        const { prompt } = await inquirer.prompt({
            type: 'input',
            name: 'prompt',
            message: '请输入重命名规则描述：',
            validate: (input) => (input ? true : '不能为空'),
        });

        await renameFiles(dir, prompt);
    },
}