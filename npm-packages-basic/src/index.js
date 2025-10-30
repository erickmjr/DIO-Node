import chalk from 'chalk';
import logSymbols from 'log-symbols';

console.log(logSymbols.success, chalk.white.bgBlueBright.italic("Connected to database!"));

console.log(logSymbols.error, chalk.white.bgRedBright.italic("Connection to database has failed!"));
