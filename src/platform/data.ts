import { useCallback, useEffect, useState } from 'react';
import info from '../../site-info.json';

/**
 * Read this website's tables in its Supabase project. Visitors are signed out
 * and can only read; send their messages with sendInquiry from ./site instead.
 */

const data = (info as { data: { url: string; publishableKey: string } | null }).data;

export type RowFilter = Record<string, string | number | boolean | null>;
export type RowQuery = { filter?: RowFilter; order?: string; limit?: number; columns?: string };
export class DataError extends Error {}

/** Whether the site is connected to a Supabase project. */
export const dataAvailable = Boolean(data);

export async function selectRows<T>(table: string, query: RowQuery = {}): Promise<T[]> {
  if (!data) throw new DataError('This website is not connected to a database.');
  if (!/^[a-z0-9_]+$/.test(table)) throw new DataError('Invalid table name.');
  const parts = ['select=' + encodeURIComponent(query.columns ?? '*')];
  for (const [column, value] of Object.entries(query.filter ?? {})) {
    parts.push(encodeURIComponent(column) + '=' + (value === null ? 'is.null' : 'eq.' + encodeURIComponent(String(value))));
  }
  if (query.order) {
    const [column, direction] = query.order.split(' ');
    parts.push('order=' + encodeURIComponent(column) + (direction?.toLowerCase() === 'desc' ? '.desc' : '.asc'));
  }
  if (query.limit) parts.push('limit=' + Math.max(1, Math.min(1000, Math.floor(query.limit))));
  let response: Response;
  try {
    response = await fetch(data.url + '/rest/v1/' + table + '?' + parts.join('&'), {
      headers: { apikey: data.publishableKey, Authorization: 'Bearer ' + data.publishableKey, Accept: 'application/json' },
    });
  } catch {
    throw new DataError('Could not load. Check your connection and try again.');
  }
  if (!response.ok) throw new DataError('Could not load this information right now.');
  return (await response.json()) as T[];
}

/** Rows of a table for a page, with loading and error states. */
export function useRows<T>(table: string, query?: RowQuery) {
  const key = JSON.stringify(query ?? {});
  const [rows, setRows] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const reload = useCallback(async () => {
    setLoading(true);
    try {
      setRows(await selectRows<T>(table, JSON.parse(key) as RowQuery));
      setError(null);
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : 'Could not load.');
    } finally {
      setLoading(false);
    }
  }, [table, key]);
  useEffect(() => {
    void reload();
  }, [reload]);
  return { rows, loading, error, reload };
}
