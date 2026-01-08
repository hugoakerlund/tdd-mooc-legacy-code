import { describe, test } from "vitest";
import { expect } from "chai";
import { Item, Shop } from "../src/gilded_rose.mjs";

describe("Gilded Rose", () => {

  test("foo", () => {
    const gildedRose = new Shop([new Item("foo", 0, 0)]);
    const items = gildedRose.updateQuality();
    expect(items[0].name).to.equal("foo");
  });

  test("Input is empty", () => {
    const gildedRose = new Shop();
    const items = gildedRose.updateQuality();
    expect(items.length).to.equal(0);
  });

  describe("Default items", () => {

    test("quality and sellIn decrease", () => {
      const gildedRose = new Shop([new Item("default", 10, 10)]);
      const items = gildedRose.updateQuality();

      expect(items[0].sellIn).to.equal(9);
      expect(items[0].quality).to.equal(9);
    });

    test("quality maximum is 50", () => {
      const gildedRose = new Shop([new Item("default", 10, 51)]);
      const items = gildedRose.updateQuality();

      expect(items[0].quality).to.equal(50);
    });

    test("quality is always non-negative", () => {
      const gildedRose = new Shop([new Item("default", 10, -2)]);
      const items = gildedRose.updateQuality();

      expect(items[0].quality).to.equal(0);
    });

    test("When sellIn < 0, quality decreases by 2", () => {
      const gildedRose = new Shop([new Item("default", -2, 10)]);
      const items = gildedRose.updateQuality();

      expect(items[0].quality).to.equal(8);
    });

    test("When sellIn == 0, quality decreases by 1", () => {
      const gildedRose = new Shop([new Item("default", 1, 10)]);
      const items = gildedRose.updateQuality();
      expect(items[0].quality).to.equal(9);

    });
  });

  describe("Backstage passes to a TAFKAL80ETC concert", () => {

    test("quality increases", () => {
      const gildedRose = new Shop([new Item("Backstage passes to a TAFKAL80ETC concert", 11, 10)]);
      const items = gildedRose.updateQuality();

      expect(items[0].sellIn).to.equal(10);
      expect(items[0].quality).to.equal(11);
    });

    test("quality increases double if sellIn >= 5", () => {
      const gildedRose = new Shop([new Item("Backstage passes to a TAFKAL80ETC concert", 6, 10)]);
      const items = gildedRose.updateQuality();

      expect(items[0].sellIn).to.equal(5);
      expect(items[0].quality).to.equal(12);
    });

    test("quality increases by three when sellIn <= 5 and sellin >= 0", () => {
      const gildedRose = new Shop([new Item("Backstage passes to a TAFKAL80ETC concert", 3, 10)]);
      const items = gildedRose.updateQuality();

      expect(items[0].sellIn).to.equal(2);
      expect(items[0].quality).to.equal(13);
    });

    test("quality increases by three when sellin == 0", () => {
      const gildedRose = new Shop([new Item("Backstage passes to a TAFKAL80ETC concert", 1, 10)]);
      const items = gildedRose.updateQuality();

      expect(items[0].sellIn).to.equal(0);
      expect(items[0].quality).to.equal(13);
    });

    test("quality goes to 0 when sellIn < 0", () => {
      const gildedRose = new Shop([new Item("Backstage passes to a TAFKAL80ETC concert", -1, 10)]);
      const items = gildedRose.updateQuality();

      expect(items[0].sellIn).to.equal(-2);
      expect(items[0].quality).to.equal(0);
    });

  });

  describe("Aged Brie", () => {
    test("quality increases by 2 when sellIn < 0", () => {
      const gildedRose = new Shop([new Item("Aged Brie", -1, 10)]);
      const items = gildedRose.updateQuality();

      expect(items[0].sellIn).to.equal(-2);
      expect(items[0].quality).to.equal(12);

    });

    test("quality increases by 1 when sellIn > 0", () => {
      const gildedRose = new Shop([new Item("Aged Brie", 1, 10)]);
      const items = gildedRose.updateQuality();

      expect(items[0].sellIn).to.equal(0);
      expect(items[0].quality).to.equal(11);
    });
  });

  describe("Sulfuras, Hand of Ragnaros", () => {
    test("sellIn does not decrease", () => {
      const gildedRose = new Shop([new Item("Sulfuras, Hand of Ragnaros", 1, 10)]);
      const items = gildedRose.updateQuality();
      expect(items[0].sellIn).to.equal(1);

    });

    test("quality does not decrease and is always 80", () => {
      const gildedRose = new Shop([new Item("Sulfuras, Hand of Ragnaros", 1, 80), new Item("Sulfuras, Hand of Ragnaros", 5, 10)]);
      const items = gildedRose.updateQuality();
      expect(items[0].quality).to.equal(80);
      expect(items[1].quality).to.equal(80);

    });
  });

  describe("conjured", () => {
    test("conjured items degrade in quality twice as fast as normal items", () => {
      const gildedRose = new Shop([new Item("Conjured", 1, 10)]);
      const items = gildedRose.updateQuality();
      expect(items[0].quality).to.equal(8);
    });

    test("conjured items degrade in quality four time as fast as normal items with negative sellIn", () => {
      const gildedRose = new Shop([new Item("Conjured", -1, 10)]);
      const items = gildedRose.updateQuality();
      expect(items[0].quality).to.equal(6);
    });
  });
});
