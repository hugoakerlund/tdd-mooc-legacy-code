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

  test("Item with name: \"Backstage passes to a TAFKAL80ETC concert\"", () => {
    const gildedRose = new Shop([new Item("Backstage passes to a TAFKAL80ETC concert", 10, 10)]);
    const items = gildedRose.updateQuality();

    expect(items[0].name).to.equal("Backstage passes to a TAFKAL80ETC concert");
    expect(items[0].sellIn).to.equal(9);
    expect(items[0].quality).to.equal(12);
  });

  test("Item with name: \"Backstage passes to a TAFKAL80ETC concert\" and sellin < 0", () => {
    const gildedRose = new Shop([new Item("Backstage passes to a TAFKAL80ETC concert", -1, 10)]);
    const items = gildedRose.updateQuality();

    expect(items[0].name).to.equal("Backstage passes to a TAFKAL80ETC concert");
    expect(items[0].sellIn).to.equal(-2);
    expect(items[0].quality).to.equal(0);
  });

  test("Item with sellin < 0", () => {
    const gildedRose = new Shop([new Item("Item with sellin < 0", -1, 10)]);
    const items = gildedRose.updateQuality();

    expect(items[0].name).to.equal("Item with sellin < 0");
    expect(items[0].sellIn).to.equal(-2);
    expect(items[0].quality).to.equal(8);
  });

  test("Item with name: \"Aged Brie\" and sellin < 0", () => {
    const gildedRose = new Shop([new Item("Aged Brie", -1, 10)]);
    const items = gildedRose.updateQuality();

    expect(items[0].name).to.equal("Aged Brie");
    expect(items[0].sellIn).to.equal(-2);
    expect(items[0].quality).to.equal(12);
  });

  test("Item with name: \"Aged Brie\" and sellin < 0 and quality > 50", () => {
    const gildedRose = new Shop([new Item("Aged Brie", -1, 51)]);
    const items = gildedRose.updateQuality();

    expect(items[0].name).to.equal("Aged Brie");
    expect(items[0].sellIn).to.equal(-2);
    expect(items[0].quality).to.equal(50);
  });

});
