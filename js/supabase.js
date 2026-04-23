const supabaseUrl = 'SUA_URL_DO_SUPABASE_AQUI';
const supabaseKey = 'SUA_CHAVE_PUBLICA_DO_SUPABASE_AQUI';

// Initialize the Supabase client
// Make sure to include the Supabase script in the HTML before this file:
// <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>

const supabase = supabaseUrl !== 'SUA_URL_DO_SUPABASE_AQUI' 
    ? window.supabase.createClient(supabaseUrl, supabaseKey) 
    : null;

if (!supabase) {
    console.warn("Supabase não configurado. Por favor, insira as credenciais no js/supabase.js.");
}

window.db = supabase;
