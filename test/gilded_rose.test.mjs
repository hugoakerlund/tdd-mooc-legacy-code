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

      expect(items[0].name).to.equal("default");
      expect(items[0].sellIn).to.equal(9);
      expect(items[0].quality).to.equal(9);
    });

    test("Quality maximum is 50", () => {
      const gildedRose = new Shop([new Item("default", 10, 51)]);
      const items = gildedRose.updateQuality();

      expect(items[0].name).to.equal("default");
      expect(items[0].quality).to.equal(50);
    });

    test("Quality is always non-negative", () => {
      const gildedRose = new Shop([new Item("default", 10, -2)]);
      const items = gildedRose.updateQuality();

      expect(items[0].name).to.equal("default");
      expect(items[0].quality).to.equal(0);
    });

    test("When sellIn < 0, quality decreases by 2", () => {
      const gildedRose = new Shop([new Item("default", -2, 10)]);
      const items = gildedRose.updateQuality();

      expect(items[0].name).to.equal("default");
      expect(items[0].quality).to.equal(8);

    });
  });

  describe("Backstage passes to a TAFKAL80ETC concert", () => {

    test("quality increases", () => {
      const gildedRose = new Shop([new Item("Backstage passes to a TAFKAL80ETC concert", 11, 10)]);
      const items = gildedRose.updateQuality();

      expect(items[0].name).to.equal("Backstage passes to a TAFKAL80ETC concert");
      expect(items[0].sellIn).to.equal(10);
      expect(items[0].quality).to.equal(11);
    });

    test("quality increases double if sellIn >= 5", () => {
      const gildedRose = new Shop([new Item("Backstage passes to a TAFKAL80ETC concert", 6, 10)]);
      const items = gildedRose.updateQuality();

      expect(items[0].name).to.equal("Backstage passes to a TAFKAL80ETC concert");
      expect(items[0].sellIn).to.equal(5);
      expect(items[0].quality).to.equal(12);
    });

    test("quality increases by three when sellIn <= 5 and sellin >= 0", () => {
      const gildedRose = new Shop([new Item("Backstage passes to a TAFKAL80ETC concert", 3, 10)]);
      const items = gildedRose.updateQuality();

      expect(items[0].name).to.equal("Backstage passes to a TAFKAL80ETC concert");
      expect(items[0].sellIn).to.equal(2);
      expect(items[0].quality).to.equal(13);
    });

    test("quality goes to 0 when sellIn < 0", () => {
      const gildedRose = new Shop([new Item("Backstage passes to a TAFKAL80ETC concert", -1, 10)]);
      const items = gildedRose.updateQuality();

      expect(items[0].name).to.equal("Backstage passes to a TAFKAL80ETC concert");
      expect(items[0].sellIn).to.equal(-2);
      expect(items[0].quality).to.equal(0);
    });

  });



  describe("Aged Brie", () => {
    test("quality increases correctly", () => {
      const gildedRose = new Shop([new Item("Aged Brie", -1, 10), new Item("Aged Brie", 1, 10)]);
      const items = gildedRose.updateQuality();

      expect(items[0].name).to.equal("Aged Brie");
      expect(items[0].sellIn).to.equal(-2);
      expect(items[0].quality).to.equal(12);

      expect(items[1].name).to.equal("Aged Brie");
      expect(items[1].sellIn).to.equal(0);
      expect(items[1].quality).to.equal(11);
    });
  });

  describe("Sulfuras, Hand of Ragnaros", () => {
    test("", () => {

    });
  });

});
