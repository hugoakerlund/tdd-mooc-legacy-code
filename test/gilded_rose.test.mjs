import { describe, test } from "vitest";
import { expect } from "chai";
import { Item, Shop } from "../src/gilded_rose.mjs";

describe("Gilded Rose", () => {

  test("foo", () => {
    const name = "foo";
    const sellIn = 0;
    const quality = 0;

    const gildedRose = new Shop([new Item(name, sellIn, quality)]);
    const items = gildedRose.updateQuality();
    expect(items[0].name).to.equal(name);
  });

  test("Input is empty", () => {
    const gildedRose = new Shop();
    const items = gildedRose.updateQuality();
    expect(items.length).to.equal(0);
  });

  describe("Default items", () => {
    const name = "default";

    test("quality and sellIn decrease", () => {
      const sellIn = 10;
      const quality = 10;

      const gildedRose = new Shop([new Item(name, sellIn, quality)]);
      const items = gildedRose.updateQuality();
      expect(items[0].sellIn).to.equal(sellIn - 1);
      expect(items[0].quality).to.equal(quality - 1);
    });

    test("quality maximum is 50", () => {
      const sellIn = 10;
      const quality = 51;

      const gildedRose = new Shop([new Item(name, sellIn, quality)]);
      const items = gildedRose.updateQuality();
      expect(items[0].quality).to.equal(50);
    });

    test("quality is always non-negative", () => {
      const sellIn = 10;
      const quality = -2;

      const gildedRose = new Shop([new Item(name, sellIn, quality)]);
      const items = gildedRose.updateQuality();
      expect(items[0].quality).to.equal(0);
    });

    test("When sellIn < 0, quality decreases by 2", () => {
      const sellIn = -2;
      const quality = 10;

      const gildedRose = new Shop([new Item(name, sellIn, quality)]);
      const items = gildedRose.updateQuality();
      expect(items[0].quality).to.equal(quality - 2);
    });

    test("When sellIn == 0, quality decreases by 1", () => {
      const sellIn = 1;
      const quality = 10;

      const gildedRose = new Shop([new Item(name, sellIn, quality)]);
      const items = gildedRose.updateQuality();
      expect(items[0].quality).to.equal(quality - 1);
    });
  });

  describe("Backstage passes to a TAFKAL80ETC concert", () => {
    let name = "Backstage passes to a TAFKAL80ETC concert";

    test("quality increases", () => {
      const sellIn = 11;
      const quality = 10;

      const gildedRose = new Shop([new Item(name, sellIn, quality)]);
      const items = gildedRose.updateQuality();
      expect(items[0].sellIn).to.equal(sellIn - 1);
      expect(items[0].quality).to.equal(quality + 1);
    });

    test("quality increases double if sellIn >= 5", () => {
      const sellIn = 6;
      const quality = 10;

      const gildedRose = new Shop([new Item(name, sellIn, quality)]);
      const items = gildedRose.updateQuality();
      expect(items[0].sellIn).to.equal(sellIn - 1);
      expect(items[0].quality).to.equal(quality + 2);
    });

    test("quality increases by three when sellIn <= 5 and sellin >= 0", () => {
      const sellIn = 3;
      const quality = 10;

      const gildedRose = new Shop([new Item(name, sellIn, quality)]);
      const items = gildedRose.updateQuality();
      expect(items[0].sellIn).to.equal(sellIn - 1);
      expect(items[0].quality).to.equal(quality + 3);
    });

    test("quality increases by three when sellin == 0", () => {
      const sellIn = 1;
      const quality = 10;

      const gildedRose = new Shop([new Item(name, sellIn, quality)]);
      const items = gildedRose.updateQuality();
      expect(items[0].sellIn).to.equal(sellIn - 1);
      expect(items[0].quality).to.equal(quality + 3);
    });

    test("quality goes to 0 when sellIn < 0", () => {
      const sellIn = -1;
      const quality = 10;

      const gildedRose = new Shop([new Item(name, sellIn, quality)]);
      const items = gildedRose.updateQuality();
      expect(items[0].sellIn).to.equal(sellIn - 1);
      expect(items[0].quality).to.equal(0);
    });
  });

  describe("Aged Brie", () => {
    let name = "Aged Brie";

    test("quality increases by 2 when sellIn < 0", () => {
      const sellIn = -1;
      const quality = 10;

      const gildedRose = new Shop([new Item(name, sellIn, quality)]);
      const items = gildedRose.updateQuality();
      expect(items[0].sellIn).to.equal(sellIn - 1);
      expect(items[0].quality).to.equal(quality + 2);

    });

    test("quality increases by 1 when sellIn > 0", () => {
      const sellIn = 1;
      const quality = 10;

      const gildedRose = new Shop([new Item(name, sellIn, quality)]);
      const items = gildedRose.updateQuality();
      expect(items[0].sellIn).to.equal(sellIn - 1);
      expect(items[0].quality).to.equal(quality + 1);
    });
  });

  describe("Sulfuras, Hand of Ragnaros", () => {
    let name = "Sulfuras, Hand of Ragnaros";

    test("sellIn does not decrease", () => {
      const sellIn = 1;
      const quality = 10;

      const gildedRose = new Shop([new Item(name, sellIn, quality)]);
      const items = gildedRose.updateQuality();
      expect(items[0].sellIn).to.equal(sellIn);
    });

    test("when quality is 80 it does not change", () => {
      const sellIn = 1;
      const quality = 80;

      const gildedRose = new Shop([new Item(name, sellIn, quality)]);
      const items = gildedRose.updateQuality();
      expect(items[0].quality).to.equal(quality);
    });

    test("quality does not decrease and is always 80", () => {
      const sellIn = 5;
      const quality = 10;

      const gildedRose = new Shop([new Item(name, sellIn, quality)]);
      const items = gildedRose.updateQuality();
      expect(items[0].quality).to.equal(80);
    });
  });

  describe("Conjured", () => {
    let name = "Conjured";

    test("Conjured items degrade in quality twice as fast as normal items", () => {
      const sellIn = 1;
      const quality = 10;

      const gildedRose = new Shop([new Item(name, sellIn, quality)]);
      const items = gildedRose.updateQuality();
      expect(items[0].quality).to.equal(quality - 2);
    });

    test("Conjured items degrade in quality four time as fast as normal items with negative sellIn", () => {
      const sellIn = -1;
      const quality = 10;

      const gildedRose = new Shop([new Item(name, sellIn, quality)]);
      const items = gildedRose.updateQuality();
      expect(items[0].quality).to.equal(quality - 4);
    });
  });
});
