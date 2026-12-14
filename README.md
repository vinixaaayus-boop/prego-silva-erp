# Prego & Silva — ERP

Sistema de gestão para casa de ração, planejado para uso em computador e celular.

## Escopo

- Loja única e catálogo organizado por marca, linha, espécie, embalagem e código de barras.
- Cadastro de produtos, fornecedores, clientes e usuários com permissões.
- Estoque por unidade/embalagem, lote e validade, inventários e movimentações auditáveis.
- PDV: caixa, Pix, dinheiro, cartão e vendas fiadas com contas a receber.
- Gestão financeira: caixa, receitas, despesas, contas a pagar e relatórios.
- Integração futura com a vitrine online, com sincronização de estoque e pedidos.
- Operação offline com fila de eventos, identificadores únicos, prevenção de duplicidade e tratamento de conflitos.
- Módulo fiscal NF-e/NFC-e: somente após integração homologada, cadastro tributário e validação de regras vigentes. Offline fiscal e contingência seguem regras específicas da UF.

## Stack proposta

Frontend: React + TypeScript (PWA). Backend: Supabase/PostgreSQL com RLS e políticas de acesso. Hospedagem a definir. Nenhuma credencial deve entrar no repositório.

## Estado atual

Planejamento iniciado. Não há aplicação de produção, emissão fiscal real, banco de dados ou operações offline implementadas. Os exemplos da conversa são protótipos com dados fictícios.

## Prioridades

1. Modelo de dados, login e permissões.
2. Cadastro de produtos, categorias e fornecedores.
3. Movimentação segura de estoque e inventários.
4. PDV e clientes/crediário.
5. Caixa e financeiro.
6. Integração fiscal homologada e testes.
7. Offline com sincronização e integração da loja virtual.

## Segurança

Este repositório não deve conter dados reais de clientes, documentos fiscais, certificados digitais, senhas ou chaves privadas. Usar ambiente de teste antes de operar na loja.
