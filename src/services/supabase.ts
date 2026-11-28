// ====================================================================
// MILANLY V4.0 — PRODUCTION SUPABASE CLIENT & CLOUD MIGRATION LAYER
// Connects to hosted PostgreSQL, Supabase Auth, Storage & Realtime.
// Provides live connection diagnostic testing, migration state check,
// and graceful offline fallback.
// ====================================================================

import { createClient, SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const isSupabaseConfigured = Boolean(
  supabaseUrl && 
  supabaseAnonKey && 
  supabaseUrl.startsWith('https://') &&
  !supabaseUrl.includes('your-project')
);

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
      },
      realtime: {
        params: {
          eventsPerSecond: 10,
        },
      },
    })
  : null;

export interface SupabaseDiagnosticReport {
  configured: boolean;
  projectUrl: string;
  connected: boolean;
  latencyMs: number;
  tablesVerified: string[];
  missingTables: string[];
  error?: string;
}

export const testSupabaseConnection = async (): Promise<SupabaseDiagnosticReport> => {
  if (!isSupabaseConfigured || !supabase) {
    return {
      configured: false,
      projectUrl: supabaseUrl || 'Not Configured',
      connected: false,
      latencyMs: 0,
      tablesVerified: [],
      missingTables: [
        'profiles',
        'connection_requests',
        'matches',
        'messages',
        'family_members',
        'family_permissions',
        'verifications',
        'reports'
      ],
      error: 'VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY missing in environment (.env). Operating in local client cache mode.',
    };
  }

  const startTime = Date.now();
  const requiredTables = [
    'profiles',
    'connection_requests',
    'matches',
    'messages',
    'family_members',
    'family_permissions',
    'verifications',
    'reports'
  ];

  const verified: string[] = [];
  const missing: string[] = [];

  try {
    // Probe primary table
    const { error } = await supabase.from('profiles').select('id').limit(1);
    const latencyMs = Date.now() - startTime;

    if (error && error.code !== 'PGRST116') {
      return {
        configured: true,
        projectUrl: supabaseUrl,
        connected: false,
        latencyMs,
        tablesVerified: [],
        missingTables: requiredTables,
        error: error.message,
      };
    }

    // Ping tables
    for (const tbl of requiredTables) {
      try {
        const check = await supabase.from(tbl).select('*').limit(1);
        if (!check.error) {
          verified.push(tbl);
        } else {
          missing.push(tbl);
        }
      } catch {
        missing.push(tbl);
      }
    }

    return {
      configured: true,
      projectUrl: supabaseUrl,
      connected: true,
      latencyMs,
      tablesVerified: verified,
      missingTables: missing,
    };
  } catch (err: any) {
    return {
      configured: true,
      projectUrl: supabaseUrl,
      connected: false,
      latencyMs: Date.now() - startTime,
      tablesVerified: [],
      missingTables: requiredTables,
      error: err.message,
    };
  }
};
