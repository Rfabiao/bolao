# Bolão Mega-Sena 2.0 — candidato a homologação

1. Faça backup do schema bolao e dos arquivos publicados. Não altere FinanTech.
2. Em ambiente de teste equivalente à v1.3, execute upgrade-v2.0.sql no SQL Editor. O script remove participantes, jogos e resultados antigos; preserva bolao.admins e auth.users. Não execute duas vezes.
3. Mantenha o config.js publicado (URL e chave publicável). O arquivo incluído é modelo. Mantenha bolao nos schemas expostos.
4. Publique index.html, admin.html e api.js no GitHub Pages. Entre no portal administrativo, cadastre concurso, bolão e copie o link.
5. Administradores restritos precisam de conta Auth já existente; atribua acesso por e-mail e bolão. Não altere contas FinanTech.

## Homologação obrigatória
Teste dois bolões no mesmo concurso, mesmo CPF em ambos, duplicidade interna, limite de vagas, prazo, alteração de jogos pendentes, pagamento, lotérica, reversões, exportação, resultado e isolamento com dois administradores. A substituição de jogos é atômica no reenvio, mantendo os anteriores até sucesso. Códigos são aleatórios e armazenados como hash. Limite básico por CPF/grupo/hora; não substitui CAPTCHA ou proteção de borda. Não foi executado contra PostgreSQL/Supabase nem testado no navegador. Não publicar em produção antes da homologação. Interface administrativa usa diálogos simples para cadastro. CSV usa ponto e vírgula e BOM UTF-8.
