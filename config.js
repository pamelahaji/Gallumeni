// Configuração pública do Supabase (a chave "anon" é feita para ficar no navegador).
// Projeto "gallumeni" no Supabase (região São Paulo). Chave em: Project Settings > API.
// A segurança vem das regras da tabela (supabase/schema.sql): a chave só consegue INSERIR na lista de espera.
window.GALLUMENI_CONFIG = {
  SUPABASE_URL: "https://dnrlaupxqybzvinbdydm.supabase.co",
  SUPABASE_ANON_KEY: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRucmxhdXB4cXlienZpbmJkeWRtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYyODAwNzcsImV4cCI6MjExMTg1NjA3N30.uuBRvGUoALX04MpqdwSJIoG64aQPa_lxgFVB9MMfk9Y"
};
