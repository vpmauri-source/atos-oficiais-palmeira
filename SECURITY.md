# Política de segurança

Este repositório publica uma página estática com a compilação dos atos oficiais
do Município de Palmeira das Missões/RS. Os dados são obtidos da página oficial
do Município (`palmeiradasmissoes.atende.net`).

## Escopo

- Conteúdo HTML, CSS e JavaScript deste repositório.
- Integridade dos dados exibidos em relação à fonte oficial.

Não são aceitos segredos, credenciais, chaves de API ou dados pessoais em commits.

## Como reportar uma vulnerabilidade

Não abra issue pública para vulnerabilidades. Comunique o responsável pelo
repositório por canal privado: [A DEFINIR — e-mail institucional de contato], descrevendo:

1. O local afetado (arquivo e trecho).
2. Os passos para reproduzir.
3. O impacto esperado.

Prazos de resposta: [A DEFINIR PELO RESPONSÁVEL DO REPOSITÓRIO].

## Controles adotados

- Política de segurança de conteúdo (CSP) restritiva: sem scripts inline, sem
  estilos inline, sem conexões de rede a partir da página.
- Links externos com `rel="noopener noreferrer"`.
- Referrer restrito a `strict-origin-when-cross-origin`.
- Verificação automática de segredos em cada push e pull request (Gitleaks).

## Limitações conhecidas

- Cabeçalhos HTTP como `Strict-Transport-Security`, `X-Frame-Options` e
  `frame-ancestors` não podem ser definidos por `<meta>`. Devem ser configurados
  na hospedagem. Se a hospedagem não permitir, registrar como risco aceito.
