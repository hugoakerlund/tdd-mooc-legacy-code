export class Item {
  constructor(name, sellIn, quality) {
    this.name = name;
    this.sellIn = sellIn;
    this.quality = quality;
  }
}

export class Shop {
  constructor(items = []) {
    this.items = items;
  }

  updateQuality() {
    for (let item of this.items) {

      item.sellIn--;

      switch(item.name) {
        case "Sulfuras, Hand of Ragnaros":
          item.sellIn++;
          break;

        case "Backstage passes to a TAFKAL80ETC concert":
          this.updateConcertItem(item);
          break;

        case "Aged Brie":
          this.updateAgedBrie(item);
          break;

        case "Conjured":
          this.updateConjured(item);
          break;

        default:
          if (item.sellIn >= 0) {
            item.quality--;
          }
          else {
            item.quality -= 2;
          }
      }

      if (item.name == "Sulfuras, Hand of Ragnaros") {
        item.quality = 80;
      }
      else {
        const atMost50 = Math.min(item.quality, 50);
        item.quality = Math.max(atMost50, 0);
      }
    }
    return this.items;
  }

  updateConcertItem(item) {
    if (item.sellIn >= 10) {
      item.quality++;
    }
    else if (item.sellIn >= 5) {
      item.quality += 2;
    }
    else if (item.sellIn >= 0) {
      item.quality += 3;
    }
    else {
      item.quality = 0;
    }
  }

  updateAgedBrie(item) {
    if (item.sellIn >= 0) {
      item.quality++;
    }
    else {
      item.quality += 2;
    }
  }

  updateConjured(item) {
    if (item.sellIn >= 0) {
      item.quality -= 2;
    }
    else {
      item.quality -= 4;
    }
  }
}
