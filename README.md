# Bolão v2.3 — atualização incremental
1. Execute upgrade-v2.3.sql no SQL Editor após a correção v2.2.1 (limit_attempt).
2. Publique index.html e admin.html. Preserve api.js e config.js atuais.
3. Teste consulta pelo CPF na raiz e em links de grupos, pagamentos e jogos registrados. A edição continua protegida pelo código.
4. A consulta pública por CPF não autentica identidade. Limite por CPF/hora reaproveita a função existente; não impede enumeração distribuída. Não exponha CPF/Pix/nome de terceiros. Antes de produção, considere autenticação por código curto ou OTP e limitação no gateway.
5. Dados existentes preservados; nenhum reset necessário. Acesso ao grupo exige pagamento e todos os jogos próprios registrados; somente apostas registradas são exibidas. Não executado no Supabase.
