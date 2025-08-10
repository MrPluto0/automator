import { renameFiles } from '@/actions/file-rename';
import { Command } from 'commander';

export function createFileRenameCommand(): Command {
    const cmd = new Command('rename');

    cmd
        .description('根据描述批量重命名指定目录内的文件')
        .requiredOption('-d, --dir <path>', '目标文件夹路径')
        .requiredOption('-p, --prompt <string>', '重命名规则描述，用于AI理解')
        .action(async (opts) => {
            renameFiles(opts.dir, opts.prompt)
        });

    return cmd;
}
