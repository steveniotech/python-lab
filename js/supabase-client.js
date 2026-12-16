// io Tech Center — Supabase Cloud Sync & Auth Code Client (Supabase JS v2 CDN)

// =========================================================================
// Supabase Credentials (update these constants if your project changes)
// =========================================================================
export const SUPABASE_URL = 'https://pssffizloghtpcajgokk.supabase.co/rest/v1/';
export const SUPABASE_ANON_KEY = 'sb_publishable_HYGVGZJCPASKYrqDCvJe7w_ZkhcnVp1';

// Supabase JS v2 createClient() expects the project root URL (without /rest/v1/)
function getProjectBaseUrl(rawUrl) {
  return String(rawUrl || '').trim().replace(/\/rest\/v1\/?$/i, '');
}

let _client = null;

/**
 * Lazily initializes and returns the Supabase v2 client,
 * waiting briefly if the deferred CDN script is still loading.
 */
export async function getSupabaseClient() {
  if (_client) return _client;

  let retries = 0;
  while (typeof window !== 'undefined' && !window.supabase?.createClient && retries < 40) {
    await new Promise((r) => setTimeout(r, 100));
    retries++;
  }

  if (typeof window === 'undefined' || !window.supabase?.createClient) {
    return null;
  }

  const baseUrl = getProjectBaseUrl(SUPABASE_URL);
  _client = window.supabase.createClient(baseUrl, SUPABASE_ANON_KEY, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
  });
  return _client;
}

/**
 * Normalize a login code (trim + uppercase), e.g., " io-1001 " -> "IO-1001".
 */
export function normalizeLoginCode(rawCode) {
  return String(rawCode || '').trim().toUpperCase();
}

/**
 * Look up a student or teacher in public.students by login_code (case-insensitive).
 * Returns { user, error, offline }.
 */
export async function lookupUserByLoginCode(rawCode) {
  const code = normalizeLoginCode(rawCode);
  if (!code) {
    return { user: null, error: 'Please enter a login code.', offline: false };
  }

  const client = await getSupabaseClient();
  if (!client) {
    return {
      user: null,
      error: 'Cloud connection unavailable right now. You can continue as Guest (Local Only).',
      offline: true,
    };
  }

  try {
    const { data, error } = await client
      .from('students')
      .select('id, student_name, login_code, role, created_at')
      .ilike('login_code', code)
      .limit(1);

    if (error) {
      console.error('Supabase login lookup error:', error);
      return {
        user: null,
        error: `Could not verify login code (${error.message}).`,
        offline: false,
      };
    }

    if (!data || data.length === 0) {
      return {
        user: null,
        error: `Login code "${code}" was not found. Double-check your class code or ask your io Tech Center instructor!`,
        offline: false,
      };
    }

    const row = data[0];
    return {
      user: {
        id: row.id,
        student_name: row.student_name,
        login_code: row.login_code,
        role: String(row.role || 'student').toLowerCase(),
        created_at: row.created_at,
      },
      error: null,
      offline: false,
    };
  } catch (err) {
    console.error('Supabase network error during login:', err);
    return {
      user: null,
      error: 'Unable to reach the cloud right now. Check your internet connection or continue as Guest.',
      offline: true,
    };
  }
}

/**
 * Fetch all progress rows from public.student_progress for a specific login_code.
 */
export async function fetchStudentProgress(loginCode) {
  const client = await getSupabaseClient();
  if (!client) return { rows: [], error: 'Offline', offline: true };

  try {
    const { data, error } = await client
      .from('student_progress')
      .select(
        'id, login_code, lesson_id, lesson_title, completed, xp_earned, saved_code, time_spent_sec, attempts, last_error, current_step, hints_used, updated_at'
      )
      .eq('login_code', loginCode)
      .order('lesson_id', { ascending: true });

    if (error) {
      console.error('Supabase fetchStudentProgress error:', error);
      return { rows: [], error: error.message, offline: false };
    }
    return { rows: data || [], error: null, offline: false };
  } catch (err) {
    console.error('Supabase network error fetching progress:', err);
    return { rows: [], error: err.message, offline: true };
  }
}

/**
 * Upsert a single lesson's progress & saved code to public.student_progress.
 */
export async function upsertLessonProgress({
  login_code,
  lesson_id,
  lesson_title,
  completed,
  xp_earned,
  saved_code,
  time_spent_sec = 0,
  attempts = 0,
  last_error = null,
  current_step = 'learn',
  hints_used = 0,
}) {
  if (!login_code || !lesson_id) return { ok: false, error: 'Missing login_code or lesson_id' };

  const client = await getSupabaseClient();
  if (!client) return { ok: false, error: 'Offline', offline: true };

  try {
    const payload = {
      login_code,
      lesson_id: Number(lesson_id),
      lesson_title: String(lesson_title || `Lesson ${lesson_id}`),
      completed: Boolean(completed),
      xp_earned: Number(xp_earned || 0),
      saved_code: saved_code ?? '',
      time_spent_sec: Math.max(0, Math.round(Number(time_spent_sec || 0))),
      attempts: Math.max(0, Math.round(Number(attempts || 0))),
      last_error: last_error ? String(last_error).slice(0, 300) : null,
      current_step: String(current_step || 'learn'),
      hints_used: Math.max(0, Math.round(Number(hints_used || 0))),
      updated_at: new Date().toISOString(),
    };

    const { error } = await client
      .from('student_progress')
      .upsert(payload, { onConflict: 'login_code,lesson_id' });

    if (error) {
      console.error('Supabase upsertLessonProgress error:', error);
      return { ok: false, error: error.message, offline: false };
    }
    return { ok: true, error: null, offline: false };
  } catch (err) {
    console.error('Supabase network error upserting progress:', err);
    return { ok: false, error: err.message, offline: true };
  }
}

/**
 * Teacher Dashboard: Fetch all students (role = 'student') and all student_progress rows.
 */
export async function fetchAllStudentsAndProgress() {
  const client = await getSupabaseClient();
  if (!client) {
    return { students: [], progressRows: [], error: 'Cloud connection unavailable.' };
  }

  try {
    const [studentsRes, progressRes] = await Promise.all([
      client
        .from('students')
        .select('id, student_name, login_code, role, created_at')
        .eq('role', 'student')
        .order('created_at', { ascending: false }),
      client
        .from('student_progress')
        .select(
          'id, login_code, lesson_id, lesson_title, completed, xp_earned, saved_code, time_spent_sec, attempts, last_error, current_step, hints_used, updated_at'
        )
        .order('lesson_id', { ascending: true }),
    ]);

    if (studentsRes.error) {
      return { students: [], progressRows: [], error: studentsRes.error.message };
    }
    if (progressRes.error) {
      return { students: studentsRes.data || [], progressRows: [], error: progressRes.error.message };
    }

    return {
      students: studentsRes.data || [],
      progressRows: progressRes.data || [],
      error: null,
    };
  } catch (err) {
    return { students: [], progressRows: [], error: err.message || 'Network error' };
  }
}

/**
 * Generate a unique IO-XXXX code not present in existingCodes.
 */
export function generateUniqueStudentCode(existingCodes = []) {
  const taken = new Set(existingCodes.map((c) => normalizeLoginCode(c)));
  for (let tries = 0; tries < 200; tries++) {
    const num = Math.floor(1000 + Math.random() * 9000);
    const candidate = `IO-${num}`;
    if (!taken.has(candidate)) return candidate;
  }
  return `IO-${Date.now().toString().slice(-4)}`;
}

/**
 * Teacher Dashboard: Insert a new student record into public.students.
 */
export async function createStudentAccount({ student_name, login_code }) {
  const cleanName = String(student_name || '').trim();
  const cleanCode = normalizeLoginCode(login_code);

  if (!cleanName) return { student: null, error: 'Please enter the student name.' };
  if (!cleanCode) return { student: null, error: 'Please enter or generate a login code.' };

  const client = await getSupabaseClient();
  if (!client) return { student: null, error: 'Cloud connection unavailable.' };

  try {
    const { data, error } = await client
      .from('students')
      .insert([{ student_name: cleanName, login_code: cleanCode, role: 'student' }])
      .select('id, student_name, login_code, role, created_at')
      .single();

    if (error) {
      return { student: null, error: error.message };
    }
    return { student: data, error: null };
  } catch (err) {
    return { student: null, error: err.message || 'Network error' };
  }
}
