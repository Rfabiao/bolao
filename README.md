# Bolão Mega da Virada 2026 — 1.2

1. No projeto FinanTech (migrkjmdziggzgqiadlh), execute supabase.sql no SQL Editor uma única vez. Se o schema já existir, pare e revise; a transação não altera o schema existente.
2. Em Data API / Exposed schemas, acrescente `bolao` sem remover os schemas atuais. Não conceda acesso direto às tabelas.
3. Em Authentication / Users, crie um usuário administrativo dedicado com e-mail e senha forte. Copie seu UUID e execute: `insert into bolao.admins(user_id) values ('UUID_DO_ADMIN');` substituindo o UUID. Não altere usuários existentes.
4. Em config.js, substitua o marcador pela chave publishable (ou anon legada) do projeto. Nunca use service_role ou secret key.
5. Publique index.html, admin.html, config.js e api.js na raiz do GitHub Pages. Não publique dados pessoais nem exportações CSV. Acesse admin.html para administrar.
6. Teste com dados fictícios: cadastro válido, CPF repetido, jogo repetido em outro navegador, login sem autorização, confirmação/reversão de pagamento, resultado e CSV. O cadastro é atômico; colisões não salvam parcialmente. A geração automática evita duplicações locais; colisões globais são recusadas no envio.

Resultado: informe manualmente as seis dezenas oficiais; a conferência é automática e persistente. Não há consulta automática à Caixa. Jogos pendentes também aparecem na conferência; verifique pagamento antes de distribuir prêmios. O aplicativo não registra apostas oficiais. CSV contém dados pessoais: mantenha restrito. Não há migração de dados locais DEMO.

Antes de abrir ao público, configure proteção contra abuso/rate limiting (o cadastro é público), política de privacidade e retenção de dados. A sessão administrativa fica apenas em memória e exige novo login após recarregar ou expirar. O SQL cria somente objetos no schema bolao; a exposição do schema e o novo usuário são etapas manuais. Nenhuma alteração remota foi realizada. Testes de integração real pendentes.
