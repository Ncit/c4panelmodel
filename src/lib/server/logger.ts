/**
 * Structured JSON logger.
 *
 * In development: pretty-prints to stderr.
 * In production: emits JSON lines to stderr (stdout is reserved for app output).
 */

type LogLevel = 'debug' | 'info' | 'warn' | 'error';

const LEVEL_PRIORITY: Record<LogLevel, number> = {
	debug: 0,
	info: 1,
	warn: 2,
	error: 3
};

const isDev = process.env.NODE_ENV !== 'production';
const minLevel: LogLevel = isDev ? 'debug' : 'info';

function shouldLog(level: LogLevel): boolean {
	return LEVEL_PRIORITY[level] >= LEVEL_PRIORITY[minLevel];
}

function formatTimestamp(): string {
	return new Date().toISOString();
}

interface LogEntry {
	level: LogLevel;
	msg: string;
	requestId?: string;
	userId?: string;
	method?: string;
	path?: string;
	status?: number;
	durationMs?: number;
	[key: string]: unknown;
}

function emit(entry: LogEntry): void {
	if (isDev) {
		// Pretty print for development.
		const { level, msg, ...rest } = entry;
		const prefix = `[${entry.level.toUpperCase().padEnd(5)}] ${msg}`;
		const extra = Object.keys(rest).length ? ` ${JSON.stringify(rest)}` : '';
		console.error(`${formatTimestamp()} ${prefix}${extra}`);
	} else {
		console.error(JSON.stringify(entry));
	}
}

export const logger = {
	debug(msg: string, fields?: Record<string, unknown>): void {
		if (shouldLog('debug')) emit({ level: 'debug', msg, ...fields });
	},
	info(msg: string, fields?: Record<string, unknown>): void {
		if (shouldLog('info')) emit({ level: 'info', msg, ...fields });
	},
	warn(msg: string, fields?: Record<string, unknown>): void {
		if (shouldLog('warn')) emit({ level: 'warn', msg, ...fields });
	},
	error(msg: string, fields?: Record<string, unknown>): void {
		if (shouldLog('error')) emit({ level: 'error', msg, ...fields });
	}
};
