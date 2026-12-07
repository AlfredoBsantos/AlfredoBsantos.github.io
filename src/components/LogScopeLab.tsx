import {
  AlertTriangle,
  Download,
  FileText,
  Filter,
  FlaskConical,
  Search,
  Upload,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';

export interface ParsedLogEntry {
  id: number;
  timestamp: string;
  bucket: string;
  level: 'ERROR' | 'WARN' | 'INFO' | 'DEBUG';
  service: string;
  message: string;
  signature: string;
}

const SAMPLE_SYNTHETIC_LOGS = `2026-04-10T18:01:12Z INFO  api-gateway      GET /api/v1/orders status=200 latency=42ms req_id=9f2a1
2026-04-10T18:01:44Z INFO  order-service    Order #DEMO-401 validated and queued req_id=9f2b4
2026-04-10T18:02:05Z WARN  db-pool          Connection pool utilization at 85% (17/20 active)
2026-04-10T18:02:18Z ERROR order-service    TimeoutException: Upstream payment-gateway did not respond within 3000ms order=DEMO-402
2026-04-10T18:02:21Z ERROR order-service    TimeoutException: Upstream payment-gateway did not respond within 3000ms order=DEMO-403
2026-04-10T18:02:39Z WARN  whatsapp-worker  Retry scheduled (attempt 2/3) for webhook msg_id=88102
2026-04-10T18:03:02Z ERROR db-pool          SQLException: Connection pool exhausted after 5000ms wait tenant=demo_alpha
2026-04-10T18:03:08Z ERROR db-pool          SQLException: Connection pool exhausted after 5000ms wait tenant=demo_beta
2026-04-10T18:03:19Z ERROR db-pool          SQLException: Connection pool exhausted after 5000ms wait tenant=demo_alpha
2026-04-10T18:03:45Z WARN  api-gateway      Circuit breaker HALF_OPEN for upstream payment-gateway
2026-04-10T18:04:10Z INFO  inventory-sync   Recalculated synthetic stock snapshot items=48 duration=118ms
2026-04-10T18:04:28Z ERROR order-service    NullPointerException: Missing deliveryZone in synthetic payload order=DEMO-409
2026-04-10T18:04:55Z INFO  db-pool          Pool recovered to 40% utilization (8/20 active)
2026-04-10T18:05:14Z DEBUG whatsapp-worker  Heartbeat ACK received from synthetic broker`;

function normalizeSignature(msg: string): string {
  return msg
    .replace(/\b[0-9a-f]{5,}\b/gi, '<HEX>')
    .replace(/DEMO-\d+/g, 'DEMO-<ID>')
    .replace(/\b\d+ms\b/g, '<MS>')
    .replace(/tenant=[a-z0-9_-]+/gi, 'tenant=<TENANT>')
    .replace(/\b\d+\b/g, '<N>');
}

export function parseLogs(raw: string): ParsedLogEntry[] {
  const lines = raw
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  return lines.map((line, index) => {
    const match = line.match(
      /^(\d{4}-\d{2}-\d{2}[T\s]\d{2}:\d{2}:\d{2}Z?)\s+(ERROR|WARN|INFO|DEBUG)\s+([a-zA-Z0-9._-]+)\s+(.+)$/
    );
    if (match) {
      const [, ts, lvl, service, message] = match;
      return {
        id: index + 1,
        timestamp: ts,
        bucket: ts.slice(11, 16),
        level: lvl as ParsedLogEntry['level'],
        service,
        message,
        signature: normalizeSignature(message),
      };
    }

    const fallbackLevel: ParsedLogEntry['level'] = /error|exception|fatal/i.test(line)
      ? 'ERROR'
      : /warn/i.test(line)
        ? 'WARN'
        : /debug/i.test(line)
          ? 'DEBUG'
          : 'INFO';

    return {
      id: index + 1,
      timestamp: '00:00',
      bucket: 'raw',
      level: fallbackLevel,
      service: 'custom-log',
      message: line,
      signature: normalizeSignature(line),
    };
  });
}

export function LogScopeLab({ compact = false }: { compact?: boolean }) {
  const { locale } = useLanguage();
  const [rawLogs, setRawLogs] = useState<string>(SAMPLE_SYNTHETIC_LOGS);
  const [search, setSearch] = useState('');
  const [levelFilter, setLevelFilter] = useState<'ALL' | 'ERROR' | 'WARN' | 'INFO' | 'DEBUG'>('ALL');
  const [serviceFilter, setServiceFilter] = useState<string>('ALL');
  const [fromTime, setFromTime] = useState<string>('');
  const [toTime, setToTime] = useState<string>('');

  const entries = useMemo(() => parseLogs(rawLogs), [rawLogs]);

  const services = useMemo(
    () => Array.from(new Set(entries.map((e) => e.service))).sort(),
    [entries]
  );

  const filtered = useMemo(() => {
    return entries.filter((entry) => {
      if (levelFilter !== 'ALL' && entry.level !== levelFilter) return false;
      if (serviceFilter !== 'ALL' && entry.service !== serviceFilter) return false;
      if (fromTime && entry.bucket < fromTime) return false;
      if (toTime && entry.bucket > toTime) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        const hay = `${entry.timestamp} ${entry.level} ${entry.service} ${entry.message}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [entries, levelFilter, serviceFilter, fromTime, toTime, search]);

  const counts = useMemo(() => {
    return filtered.reduce(
      (acc, e) => {
        acc[e.level] += 1;
        return acc;
      },
      { ERROR: 0, WARN: 0, INFO: 0, DEBUG: 0 }
    );
  }, [filtered]);

  const groupedExceptions = useMemo(() => {
    const map = new Map<string, { signature: string; service: string; count: number; sample: string }>();
    filtered
      .filter((e) => e.level === 'ERROR' || e.level === 'WARN')
      .forEach((e) => {
        const key = `${e.service}::${e.signature}`;
        const existing = map.get(key);
        if (existing) {
          existing.count += 1;
        } else {
          map.set(key, {
            signature: e.signature,
            service: e.service,
            count: 1,
            sample: e.message,
          });
        }
      });
    return Array.from(map.values()).sort((a, b) => b.count - a.count);
  }, [filtered]);

  const buckets = useMemo(() => {
    const map = new Map<string, { bucket: string; total: number; errors: number }>();
    filtered.forEach((e) => {
      const curr = map.get(e.bucket) || { bucket: e.bucket, total: 0, errors: 0 };
      curr.total += 1;
      if (e.level === 'ERROR') curr.errors += 1;
      map.set(e.bucket, curr);
    });
    return Array.from(map.values());
  }, [filtered]);

  const detectedPatterns = useMemo(() => {
    const patterns: string[] = [];
    const hasPool = filtered.some((e) => /pool exhausted/i.test(e.message));
    const hasTimeout = filtered.some((e) => /timeout/i.test(e.message));
    const hasNpe = filtered.some((e) => /NullPointerException/i.test(e.message));
    if (hasPool) {
      patterns.push(
        locale === 'pt'
          ? 'Esgotamento de pool de conexões SQL detectado em rajada.'
          : 'SQL connection pool exhaustion burst detected.'
      );
    }
    if (hasTimeout) {
      patterns.push(
        locale === 'pt'
          ? 'Timeouts repetidos em serviço upstream (possível degradação externa).'
          : 'Repeated upstream timeouts detected (possible external latency spike).'
      );
    }
    if (hasNpe) {
      patterns.push(
        locale === 'pt'
          ? 'Exceção de campo nulo (NullPointerException) em validação de payload.'
          : 'Null reference exception detected during payload validation.'
      );
    }
    return patterns;
  }, [filtered, locale]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setRawLogs(reader.result);
      }
    };
    reader.readAsText(file);
  };

  const handleExportReport = () => {
    const report = {
      tool: 'LogScope — Log Analysis Lab (Synthetic Data Demo)',
      generatedAt: new Date().toISOString(),
      totalAnalyzedLines: filtered.length,
      counts,
      detectedPatterns,
      groupedExceptions,
    };
    const blob = new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'logscope-report.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const maxBucketTotal = Math.max(1, ...buckets.map((b) => b.total));

  const levelBadge = {
    ERROR: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
    WARN: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
    INFO: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
    DEBUG: 'bg-slate-700/40 text-slate-300 border-slate-600/40',
  };

  return (
    <div className="rounded-2xl border border-slate-800 bg-[#0B1222] p-5 sm:p-7">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-emerald-400 uppercase">
            <FlaskConical className="h-4 w-4" aria-hidden="true" />
            <span>LogScope — Log Analysis Lab</span>
          </div>
          <p className="mt-2 max-w-2xl text-sm text-slate-300">
            {locale === 'pt'
              ? 'Projeto independente criado para demonstrar conhecimentos em investigação de incidentes, análise de logs e desenvolvimento de ferramentas de apoio à manutenção de sistemas. Utiliza exclusivamente logs fictícios.'
              : 'Independent project created to demonstrate skills in incident investigation, log analysis, and developer tools for system maintenance. Uses exclusively synthetic logs.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <label className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-sky-400/60 cursor-pointer">
            <Upload className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
            <span>{locale === 'pt' ? 'Carregar .log fictício' : 'Upload synthetic .log'}</span>
            <input
              type="file"
              accept=".log,.txt"
              onChange={handleFileUpload}
              className="sr-only"
              aria-label={locale === 'pt' ? 'Carregar arquivo de log fictício' : 'Upload synthetic log file'}
            />
          </label>

          <button
            type="button"
            onClick={() => setRawLogs(SAMPLE_SYNTHETIC_LOGS)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-medium text-slate-200 hover:border-sky-400/60 cursor-pointer"
          >
            <FileText className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
            <span>{locale === 'pt' ? 'Dados de exemplo' : 'Sample data'}</span>
          </button>

          <button
            type="button"
            onClick={handleExportReport}
            className="inline-flex items-center gap-1.5 rounded-xl bg-sky-400 px-3 py-2 text-xs font-semibold text-slate-950 hover:bg-sky-300 cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{locale === 'pt' ? 'Exportar relatório' : 'Export report'}</span>
          </button>
        </div>
      </div>

      {/* Filters bar */}
      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <div className="relative lg:col-span-2">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={
              locale === 'pt'
                ? 'Buscar mensagem, exceção, serviço...'
                : 'Search message, exception, service...'
            }
            aria-label={locale === 'pt' ? 'Pesquisar nos logs' : 'Search logs'}
            className="w-full rounded-xl border border-slate-800 bg-slate-950/90 py-2 pr-3 pl-9 text-xs text-slate-100 placeholder:text-slate-500"
          />
        </div>

        <label className="flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-950/90 px-3 py-2 text-xs text-slate-300">
          <Filter className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
          <span className="sr-only">{locale === 'pt' ? 'Filtrar por nível' : 'Filter by level'}</span>
          <select
            value={levelFilter}
            onChange={(e) => setLevelFilter(e.target.value as typeof levelFilter)}
            className="w-full bg-transparent text-xs text-slate-100 outline-none"
          >
            <option value="ALL" className="bg-slate-900">
              {locale === 'pt' ? 'Todos os níveis' : 'All levels'}
            </option>
            <option value="ERROR" className="bg-slate-900">ERROR</option>
            <option value="WARN" className="bg-slate-900">WARN</option>
            <option value="INFO" className="bg-slate-900">INFO</option>
            <option value="DEBUG" className="bg-slate-900">DEBUG</option>
          </select>
        </label>

        <label className="flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-950/90 px-3 py-2 text-xs text-slate-300">
          <span className="sr-only">{locale === 'pt' ? 'Filtrar por serviço' : 'Filter by service'}</span>
          <select
            value={serviceFilter}
            onChange={(e) => setServiceFilter(e.target.value)}
            className="w-full bg-transparent text-xs text-slate-100 outline-none"
          >
            <option value="ALL" className="bg-slate-900">
              {locale === 'pt' ? 'Todos os serviços' : 'All services'}
            </option>
            {services.map((srv) => (
              <option key={srv} value={srv} className="bg-slate-900">
                {srv}
              </option>
            ))}
          </select>
        </label>

        <div className="grid grid-cols-2 gap-2">
          <input
            type="text"
            value={fromTime}
            onChange={(e) => setFromTime(e.target.value)}
            placeholder="18:01"
            aria-label={locale === 'pt' ? 'Hora inicial (HH:MM)' : 'Start time (HH:MM)'}
            className="rounded-xl border border-slate-800 bg-slate-950/90 px-2.5 py-2 font-mono text-xs text-slate-100 placeholder:text-slate-500"
          />
          <input
            type="text"
            value={toTime}
            onChange={(e) => setToTime(e.target.value)}
            placeholder="18:05"
            aria-label={locale === 'pt' ? 'Hora final (HH:MM)' : 'End time (HH:MM)'}
            className="rounded-xl border border-slate-800 bg-slate-950/90 px-2.5 py-2 font-mono text-xs text-slate-100 placeholder:text-slate-500"
          />
        </div>
      </div>

      {/* Metrics summary */}
      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-xl border border-rose-500/25 bg-rose-500/10 p-3">
          <div className="font-mono text-[11px] text-rose-300">ERROR</div>
          <div className="mt-1 font-display text-2xl font-bold text-rose-200">{counts.ERROR}</div>
        </div>
        <div className="rounded-xl border border-amber-500/25 bg-amber-500/10 p-3">
          <div className="font-mono text-[11px] text-amber-300">WARN</div>
          <div className="mt-1 font-display text-2xl font-bold text-amber-200">{counts.WARN}</div>
        </div>
        <div className="rounded-xl border border-sky-500/25 bg-sky-500/10 p-3">
          <div className="font-mono text-[11px] text-sky-300">INFO</div>
          <div className="mt-1 font-display text-2xl font-bold text-sky-200">{counts.INFO}</div>
        </div>
        <div className="rounded-xl border border-slate-700 bg-slate-900/70 p-3">
          <div className="font-mono text-[11px] text-slate-400">
            {locale === 'pt' ? 'EXCEÇÕES AGRUPADAS' : 'GROUPED SIGNATURES'}
          </div>
          <div className="mt-1 font-display text-2xl font-bold text-slate-100">
            {groupedExceptions.length}
          </div>
        </div>
      </div>

      {/* Chart + Exception groups */}
      <div className="mt-5 grid gap-5 lg:grid-cols-12">
        {/* Interval Bar Chart */}
        <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-4 lg:col-span-5">
          <h3 className="font-mono text-xs font-semibold text-slate-200 uppercase">
            {locale === 'pt' ? 'Eventos por intervalo' : 'Events per interval'}
          </h3>
          <div className="mt-4 flex h-36 items-end gap-3">
            {buckets.map((b) => {
              const totalH = Math.max(12, Math.round((b.total / maxBucketTotal) * 100));
              const errorH = b.total > 0 ? Math.round((b.errors / b.total) * totalH) : 0;
              return (
                <div key={b.bucket} className="flex flex-1 flex-col items-center gap-1.5">
                  <div className="flex h-28 w-full flex-col justify-end rounded-t-md bg-slate-900 p-1">
                    <div
                      className="w-full rounded-sm bg-sky-500/50 transition-all"
                      style={{ height: `${Math.max(4, totalH - errorH)}%` }}
                      title={`${b.bucket}: ${b.total} total`}
                    />
                    {b.errors > 0 && (
                      <div
                        className="mt-0.5 w-full rounded-sm bg-rose-500/80 transition-all"
                        style={{ height: `${Math.max(10, errorH)}%` }}
                        title={`${b.bucket}: ${b.errors} errors`}
                      />
                    )}
                  </div>
                  <span className="font-mono text-[10px] text-slate-400">{b.bucket}</span>
                </div>
              );
            })}
          </div>
          {detectedPatterns.length > 0 && (
            <div className="mt-4 space-y-1.5 border-t border-slate-800 pt-3">
              <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold text-amber-300">
                <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{locale === 'pt' ? 'Padrões identificados' : 'Detected patterns'}</span>
              </div>
              {detectedPatterns.map((p) => (
                <p key={p} className="text-xs text-slate-300">
                  • {p}
                </p>
              ))}
            </div>
          )}
        </div>

        {/* Grouped Exceptions */}
        <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-4 lg:col-span-7">
          <h3 className="font-mono text-xs font-semibold text-slate-200 uppercase">
            {locale === 'pt' ? 'Agrupamento de exceções e alertas' : 'Grouped exceptions & warnings'}
          </h3>
          <div className="mt-3 space-y-2">
            {groupedExceptions.length === 0 ? (
              <p className="text-xs text-slate-400">
                {locale === 'pt'
                  ? 'Nenhuma exceção encontrada para os filtros atuais.'
                  : 'No exceptions found for the active filters.'}
              </p>
            ) : (
              groupedExceptions.map((g) => (
                <div
                  key={`${g.service}-${g.signature}`}
                  className="rounded-lg border border-slate-800 bg-slate-900/70 p-3 font-mono text-xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sky-400">{g.service}</span>
                    <span className="rounded bg-rose-500/20 px-2 py-0.5 text-[11px] font-semibold text-rose-300">
                      {g.count}x
                    </span>
                  </div>
                  <p className="mt-1 break-all text-[11px] text-slate-200">{g.signature}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Log Stream */}
      {!compact && (
        <div className="mt-5 rounded-xl border border-slate-800 bg-[#050811] p-4">
          <div className="mb-2 flex items-center justify-between font-mono text-xs text-slate-400">
            <span>
              {locale === 'pt'
                ? `Linhas filtradas: ${filtered.length}`
                : `Filtered lines: ${filtered.length}`}
            </span>
            <span>UTC</span>
          </div>
          <div className="max-h-72 space-y-1.5 overflow-y-auto pr-1 font-mono text-xs">
            {filtered.map((entry) => (
              <div
                key={entry.id}
                className="flex flex-wrap items-baseline gap-2 rounded-md px-2 py-1 hover:bg-slate-900/80"
              >
                <span className="text-slate-500">{entry.timestamp}</span>
                <span
                  className={`rounded border px-1.5 py-0.5 text-[10px] font-semibold ${levelBadge[entry.level]}`}
                >
                  {entry.level}
                </span>
                <span className="text-sky-400">{entry.service}</span>
                <span className="break-all text-slate-200">{entry.message}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
