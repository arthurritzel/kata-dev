Gilded Rose Kata OCP • SRP
Inventário com regras variadas
Contexto: Uma loja vende itens. Cada item tem “dias para vender” e “qualidade” que variam de acordo com a categoria.

Onde está o desafio: um método gigante com ifs para cada tipo de item; inclusão de uma nova regra causa efeitos colaterais (violando OCP).

Requisitos (resumo fiel)
Qualidade nunca negativa e ≤ 50;
Aged Brie aumenta com o tempo;
Backstage: +1 normal, +2 (≤10), +3 (≤5), vai a 0 após o show;
Sulfuras não muda; Conjured degrada 2x.
Padrões aplicáveis
StrategyStateFactoryChain of Responsibility

Plano em 5 passos
Characterization tests para cada categoria;
Extrair interface RegraDeAtualizacao (Strategy);
Implementar estratégias por item;
Mapear categoria→regra via Factory/Map; remover ifs;
Adicionar “Conjured” sem tocar no núcleo.