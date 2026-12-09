import { erase, eraseAll } from './erase';
import { migrations } from './migrations';
import { read } from './read';
import { queries } from './queries';
import { tables } from './tables';
import { write, writeAll } from './write';

export const db = {
  erase,
  eraseAll,
  migrations,
  read,
  queries,
  tables,
  write,
  writeAll,
};
