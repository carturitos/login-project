import { Injectable, OnModuleDestroy} from '@nestjs/common';
import { Pool, type QueryResultRow } from 'pg';

@Injectable()
export class DatabaseService  implements OnModuleDestroy {
  private readonly pool = new Pool();
  query<T extends QueryResultRow>(
    sql: string, 
    parametros: unknown[] = [],
  ) {
    return this.pool.query<T>(sql, parametros);
  }

  async onModuleDestroy() {
    await this.pool.end();
  }
}
