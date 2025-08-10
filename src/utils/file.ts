import fs from 'fs-extra';
import path from 'path';

/**
 * 获取目录下所有文件列表
 * @param dirPath 目标目录路径
 * @param recursive 是否递归子目录，默认 false
 * @returns 文件绝对路径数组
 */
export async function getFileList(dirPath: string, recursive = false): Promise<string[]> {
    const result: string[] = [];

    const filenames = await fs.readdir(dirPath);

    for (const filename of filenames) {
        const fullPath = path.join(dirPath, filename);
        const stat = await fs.stat(fullPath);

        if (stat.isFile()) {
            result.push(filename);
        } else if (recursive && stat.isDirectory()) {
            const subFilenames = await getFileList(fullPath, true);
            result.push(...subFilenames);
        }
    }

    return result;
}


/**
 * 根据目标文件路径和新的文件名执行重命名
 * @param oldFilePath 旧文件完整路径，例如 /path/to/oldname.txt
 * @param newFileName 新文件名，不含路径，例如 newname.txt
 * @returns 返回重命名后的新文件完整路径
 */
export async function renameFile(oldFilePath: string, newFileName: string): Promise<string> {
    const dir = path.dirname(oldFilePath);
    const newFilePath = path.join(dir, newFileName);

    await fs.rename(oldFilePath, newFilePath);
    return newFilePath;
}