import morgan from 'morgan';
import { createWriteStream } from 'node:fs';
// Create log file stream
const accessLogStream = createWriteStream('logs/access.log', {
    flags: 'a',
});
// HTTP request logger
const logger = morgan('combined', {
    stream: accessLogStream,
});
export default logger;
// createWriteStream — создаёт поток записи в файл.
// logs/access.log — путь к файлу.
// flags: 'a' — добавляет новые записи в конец файла, не стирая старые.
// combined — подробный формат логирования Morgan.
//# sourceMappingURL=logger.js.map