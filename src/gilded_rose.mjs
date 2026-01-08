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
          this.update_concert_item(item);
          break;

        case "Aged Brie":
          this.update_aged_brie(item);
          break;

        case "Conjured":
          this.update_conjured(item);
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
        item.quality = Math.max(Math.min(item.quality, 50), 0);
      }
    }
    return this.items;
  }

  update_concert_item(item) {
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

  update_aged_brie(item) {
    if (item.sellIn >= 0) {
      item.quality++;
    }
    else {
      item.quality += 2;
    }
  }

  update_conjured(item) {

    if (item.sellIn >= 0) {
      item.quality -= 2;
    }
    else {
      item.quality -= 4;
    }
  }
}

