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

      if (item.name == "Backstage passes to a TAFKAL80ETC concert") {
        item = this.update_concert_item(item);
        continue;
      }

      else if (item.name == "Aged Brie") {
        item = this.update_aged_brie(item);
        continue;
      }

      else if (item.name == "Sulfuras, Hand of Ragnaros") {
        continue;
      }

      if (item.quality > 0 ) {
        item.quality--;
      } 

      else if (item.quality < 50) {
        item.quality++;
      }

      if (item.sellIn < 0 && item.quality > 0 ) {
            item.quality--;
      }
    }
    return this.items;
  }

  update_aged_brie(item) {
    if (item.sellIn < 0 && item.quality < 50) {
      item.quality++;
    }
    if (item.quality < 50) {
      item.quality++;
    }
    return item;
  }

  update_concert_item(item) {
    if (item.sellIn < 11 && item.quality < 50) {
      item.quality++;
    }
    if (item.quality < 50) {
        item.quality++;
    }
    if (item.sellIn < 0) {
      item.quality = 0;
    }
    return item;
  }
}
