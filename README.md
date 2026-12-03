# Gallumeni

Site da Gallumeni: galeria digital de obras de arte físicas e originais. Publicado pelo GitHub Pages em www.gallumeni.com.br.

## Lista de espera (Supabase)

O formulário do site grava nome, e-mail e perfil (artista, curador ou comprador) numa tabela do Supabase.

1. Crie um projeto em https://supabase.com. Escolha a região São Paulo, se aparecer, por causa da LGPD.
2. No **SQL Editor**, cole e rode o arquivo `supabase/schema.sql`. Ele cria a tabela e deixa a chave pública só com permissão de **inserir**.
3. Em **Project Settings > API**, copie a URL do projeto e a chave `anon public`.
4. Cole os dois valores em `config.js` e publique. A chave `anon` pode ficar no código: sem permissão de leitura, ela não expõe os cadastros.
5. Para ver quem entrou na lista: **Table Editor > waitlist**, logada na sua conta do Supabase.

Enquanto o `config.js` estiver vazio, o formulário avisa a pessoa para escrever para contato@gallumeni.com.br.

## Arquivos

- `index.html`: a página.
- `waitlist.js`: envio do formulário.
- `config.js`: URL e chave pública do Supabase.
- `supabase/schema.sql`: tabela e regras de segurança.
- `imagens/`: logotipos, ícones e imagens.
- `marca/`: logotipo com fundo transparente, letra G e ícones quadrados.

## Pendências conhecidas

- O carrossel de "produto" aponta para `img1.jpg`, `img2.jpg` e `img3.jpg`, que não existem no repositório.
- "Obras em Destaque" usa imagens de exemplo (placehold.co) até haver obras reais.
- Falta a política de privacidade (LGPD) para linkar no formulário.
