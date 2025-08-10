import chalk from 'chalk';
import fs from 'fs-extra';
import path from 'path';
import { createSpinner, Spinner } from 'nanospinner';  // 新增

export type LogLevel = 'debug' | 'info' | 'warn' | 'error';

const levelPriority: Record<LogLevel, number> = {
    debug: 0,
    info: 1,
    warn: 2,
    error: 3,
};

interface LoggerOptions {
    level?: LogLevel;
    logToFile?: boolean;
    logDir?: string;
    jsonFormat?: boolean;
}

export class Logger {
    private currentLevel: LogLevel;
    private logToFile: boolean;
    private logDir: string;
    private jsonFormat: boolean;

    private logStream?: fs.WriteStream;

    constructor(options: LoggerOptions = {}) {
        this.currentLevel = options.level ?? 'info';
        this.logToFile = options.logToFile ?? false;
        this.logDir = options.logDir ?? path.resolve(process.cwd(), 'logs');
        this.jsonFormat = options.jsonFormat ?? false;

        if (this.logToFile) {
            fs.ensureDirSync(this.logDir);
            const filename = path.join(this.logDir, `${this.getDate()}.log`);
            this.logStream = fs.createWriteStream(filename, { flags: 'a' });
        }
    }

    setLevel(level: LogLevel) {
        this.currentLevel = level;
    }

    private shouldLog(level: LogLevel) {
        return levelPriority[level] >= levelPriority[this.currentLevel];
    }

    private getDate() {
        return new Date().toISOString().slice(0, 10); // YYYY-MM-DD
    }

    private timestamp() {
        return new Date().toISOString();
    }

    private writeToFile(level: LogLevel, msg: string) {
        if (!this.logToFile || !this.logStream) return;

        let logLine: string;
        if (this.jsonFormat) {
            logLine = JSON.stringify({
                timestamp: this.timestamp(),
                level,
                message: msg,
            });
        } else {
            logLine = `[${this.timestamp()}] [${level.toUpperCase()}] ${msg}`;
        }
        this.logStream.write(logLine + '\n');
    }

    private print(
        level: LogLevel,
        label: string,
        colorFn: (s: string) => string,
        ...msgs: any[]
    ) {
        if (!this.shouldLog(level)) return;

        console.log(colorFn(label), ...msgs);
        this.writeToFile(level, msgs.map(String).join(' '));
    }

    debug(...msgs: any[]) {
        this.print('debug', '[DEBUG]', chalk.magenta, ...msgs);
    }

    info(...msgs: any[]) {
        this.print('info', '[INFO]', chalk.blue, ...msgs);
    }

    warn(...msgs: any[]) {
        this.print('warn', '[WARN]', chalk.yellow, ...msgs);
    }

    error(...msgs: any[]) {
        this.print('error', '[ERROR]', chalk.red, ...msgs);
    }

    success(...msgs: any[]) {
        this.print('info', '[SUCCESS]', chalk.green, ...msgs);
    }

    // 替换这里，返回 nanospinner Spinner 实例
    loading(msg: string): Spinner {
        return createSpinner(msg).start();
    }

    close() {
        if (this.logStream) {
            this.logStream.end();
        }
    }
}

export const log = new Logger();
