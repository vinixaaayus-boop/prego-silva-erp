# Prioridades — Prego & Silva

Escopo: loja única, estoque por embalagem/unidade, vendas presenciais, desktop e celular. Integração com site adiada. Base pretendida: FinOpenPOS, preservando licença e autoria; importação ainda pendente.

## P0 — Operação essencial
- PDV com busca por nome e código de barras, carrinho, quantidade, desconto autorizado e pagamento.
- Estoque: cadastro por espécie, marca, linha e embalagem; entradas e saídas auditáveis; saldo não negativo; baixa atômica na venda; estorno vinculado à venda original.
- Fiado: cliente obrigatório, saldo devedor, pagamentos parciais, histórico e permissões.
- Caixa: abertura, fechamento, Pix, dinheiro, cartão e conciliação; separar venda de recebimento.
- Interface responsiva em português, verde e dourado provisórios, atalhos e menus simples.

## P1 — Requisitos para produção
- Login individual, perfis administrador/caixa/estoque, controle de acesso no servidor.
- Lotes, validade, alertas de reposição e inventário.
- Offline: fila persistente, IDs idempotentes, resolução de conflitos, política para estoque concorrente; testes de perda de conexão.
- Fiscal: NF-e/NFC-e em homologação, dados tributários, certificado e contingência conforme regras aplicáveis em MG. Bloquear emissão real até validação.
- Backup automático, restauração testada, auditoria e proteção de dados pessoais.

## Critérios de aceite
- Venda de 2 unidades de um saldo 10 resulta em 8; repetição da mesma operação não duplica a baixa.
- Venda fiada não aumenta dinheiro recebido; pagamento parcial reduz dívida sem duplicar faturamento.
- Operador sem permissão não altera custo, cancela venda ou acessa relatórios restritos.
- Venda offline sobrevive ao reinício e sincroniza uma única vez; conflito fica sinalizado.
- Nenhum dado real, certificado ou segredo no GitHub.

## Estado
Documento de requisitos, não implementação. Validar base original, instalar dependências e executar testes antes de personalizar ou publicar.
