import autocomplete from 'inquirer-autocomplete-standalone';
import Fuse from 'fuse.js';
import dotenv from 'dotenv';
import { actions } from './actions';
import { log } from './utils/log';

dotenv.config(); // 默认读取根目录的 .env

async function main() {
    // 用Fuse做模糊搜索
    const fuse = new Fuse(actions, {
        keys: ['name', 'description'],
        threshold: 0.4,
    });

    // autocomplete直接调用，返回用户选择的value (动作name)
    const selected = await autocomplete({
        message: '请选择要执行的动作:',
        source: async (input?: string) => {
            input = input || '';
            const results = input
                ? fuse.search(input).map(res => res.item)
                : actions;
            return results.map(a => ({
                value: a.name,
                description: a.description,
            }));
        }
    });

    const action = actions.find(a => a.name === selected);
    if (action) {
        await action.execute();
    } else {
        log.warn('未选择有效动作，程序退出');
    }
}

main().catch(log.error);
