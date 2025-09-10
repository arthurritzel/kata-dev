// Item.ts - Mantém a estrutura original
export class Item {
  name: string;
  sellIn: number;
  quality: number;

  constructor(name: string, sellIn: number, quality: number) {
    this.name = name;
    this.sellIn = sellIn;
    this.quality = quality;
  }
}

// Interface Strategy para as regras de atualização
interface UpdateStrategy {
  update(item: Item): void;
}

// Classe base com lógica comum
abstract class BaseUpdateStrategy implements UpdateStrategy {
  protected constrainQuality(quality: number): number {
    return Math.max(0, Math.min(50, quality));
  }

  protected decreaseSellIn(item: Item): void {
    item.sellIn--;
  }

  abstract update(item: Item): void;
}

// Estratégia para itens normais
class NormalItemStrategy extends BaseUpdateStrategy {
  update(item: Item): void {
    const degradationRate = item.sellIn > 0 ? 1 : 2;
    item.quality = this.constrainQuality(item.quality - degradationRate);
    this.decreaseSellIn(item);
  }
}

// Estratégia para Aged Brie
class AgedBrieStrategy extends BaseUpdateStrategy {
  update(item: Item): void {
    const improvementRate = item.sellIn > 0 ? 1 : 2;
    item.quality = this.constrainQuality(item.quality + improvementRate);
    this.decreaseSellIn(item);
  }
}

// Estratégia para Backstage passes
class BackstagePassStrategy extends BaseUpdateStrategy {
  update(item: Item): void {
    if (item.sellIn <= 0) {
      item.quality = 0;
    } else {
      let improvementRate = 1;
      if (item.sellIn <= 5) {
        improvementRate = 3;
      } else if (item.sellIn <= 10) {
        improvementRate = 2;
      }
      item.quality = this.constrainQuality(item.quality + improvementRate);
    }
    this.decreaseSellIn(item);
  }
}

// Estratégia para Sulfuras (item lendário)
class SulfurasStrategy extends BaseUpdateStrategy {
  update(item: Item): void {
    // Sulfuras não muda - qualidade fixa em 80 e sellIn não diminui
    item.quality = 80;
    // sellIn não é decrementado para Sulfuras
  }
}

// Estratégia para itens Conjured
class ConjuredItemStrategy extends BaseUpdateStrategy {
  update(item: Item): void {
    const degradationRate = item.sellIn > 0 ? 2 : 4;
    item.quality = this.constrainQuality(item.quality - degradationRate);
    this.decreaseSellIn(item);
  }
}

// Factory para criar estratégias baseadas no nome do item
class UpdateStrategyFactory {
  private static strategies: { [key: string]: UpdateStrategy } = {
    'Aged Brie': new AgedBrieStrategy(),
    'Backstage passes to a TAFKAL80ETC concert': new BackstagePassStrategy(),
    'Sulfuras, Hand of Ragnaros': new SulfurasStrategy()
  };

  private static defaultStrategy = new NormalItemStrategy();
  private static conjuredStrategy = new ConjuredItemStrategy();

  static getStrategy(itemName: string): UpdateStrategy {
    // Verifica se é um item conjured
    if (itemName.toLowerCase().indexOf('conjured') === 0) {
      return this.conjuredStrategy;
    }

    // Retorna estratégia específica ou padrão
    return this.strategies[itemName] || this.defaultStrategy;
  }

  // Método para adicionar novas estratégias (extensibilidade)
  static registerStrategy(itemName: string, strategy: UpdateStrategy): void {
    this.strategies[itemName] = strategy;
  }
}

// GildedRose refatorado
export class GildedRose {
  items: Array<Item>;

  constructor(items = [] as Array<Item>) {
    this.items = items;
  }

  updateQuality(): Array<Item> {
    this.items.forEach(item => {
      const strategy = UpdateStrategyFactory.getStrategy(item.name);
      strategy.update(item);
    });

    return this.items;
  }
}