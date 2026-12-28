/*
 * Copyright (c) 2026 ROKCT INTELLIGENCE (PTY) LTD
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU Affero General Public License as published
 * by the Free Software Foundation, version 3.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
 * GNU Affero General Public License for more details.
 *
 * You should have received a copy of the GNU Affero General Public License
 * along with this program. If not, see <https://www.gnu.org/licenses/>.
 */

// The server's answers below have the shape that
// merchants/pulsar/cmds_tests/test_products_in_the_manager_app.py holds.
import assert from "node:assert/strict";
import { beforeEach, test } from "node:test";

import { getCategories } from "./categories.ts";
import { getPOSCategories, getPOSProducts } from "./pos.ts";
import { createProduct, getProduct, getProducts, updateProduct } from "./products.ts";
import { answers, calls } from "./stub.ts";

const burger = {
  id: "P-1",
  uuid: "P-1",
  img: "/files/a.png",
  price: 49.9,
  active: true,
  allow_credit: false,
  status: "published",
  translation: { locale: "en", title: "Burger", description: "Good" },
  category: { id: "C-1", translation: { title: "Burgers" } },
  unit: { id: "U-1", translation: { title: "Plate" } },
};
const row = {
  name: "P-1",
  title: "Burger",
  description: "Good",
  image: "/files/a.png",
  price: 49.9,
  active: 1,
  allow_credit: 0,
  status: "published",
  category: "Burgers",
  unit: "Plate",
};
const category = { id: "C-1", uuid: "u-1", active: true, status: "published", img: null, translation: { title: "Burgers" } };

beforeEach(() => {
  calls.length = 0;
});

test("the list and one product", async () => {
  answers["api.seller_product.get_seller_products"] = { data: [burger], meta: { total: 1 } };
  assert.deepEqual(await getProducts(2, 20), [row]);
  assert.deepEqual(calls[0][1], { limit_start: 20, limit_page_length: 20 });
  answers["api.seller_product.get_product_details"] = { data: burger };
  assert.deepEqual(await getProduct("P-1"), row);
  answers["api.seller_product.get_product_details"] = { data: {} };
  assert.equal(await getProduct("P-2"), null);
});

test("what a save answers", async () => {
  answers["api.seller_product.create_seller_product"] = { data: burger };
  answers["api.seller_product.update_seller_product"] = { data: { ...burger, category: null, unit: null, active: false } };
  assert.deepEqual(await createProduct({ title: "Burger" }), row);
  assert.deepEqual(await updateProduct("P-1", {}), { ...row, category: "", unit: "", active: 0 });
});

test("the shop's own categories", async () => {
  answers["api.seller_product.get_seller_categories"] = { data: [category] };
  assert.deepEqual(await getCategories(), [{ name: "u-1", category_name: "Burgers", image: "", active: 1, status: "published" }]);
  assert.equal(calls[0][1].mine, 1);
});

test("the till", async () => {
  assert.deepEqual(await getPOSProducts("C-1", " bur "), [{ name: "P-1", title: "Burger", image: "/files/a.png", price: 49.9 }]);
  assert.deepEqual(calls[0][1], { limit_start: 0, limit_page_length: 20, active: 1, status: "published", search: "bur", category: "C-1" });
  assert.deepEqual(await getPOSCategories(), [{ name: "C-1", title: "Burgers" }]);
});
