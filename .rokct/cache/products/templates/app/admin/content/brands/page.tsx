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

"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

import { getAllBrands } from "@/app/actions/products/admin/products";
import { Card, CardContent } from "@/components/ui/card";
import { CardsPageLoading } from "@/components/ui/loading-shapes";

import t from "@/app/lib/i18n";
export default function AdminBrandsPage() {
  const [brands, setBrands] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchBrands() {
      try {
        const data = await getAllBrands();
        setBrands(data);
      } catch (error) {
        console.error("Error fetching brands:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchBrands();
  }, []);

  if (loading) {
    return <CardsPageLoading title={t("products.brands")} grid="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6" picture className="p-8 space-y-8" />;
  }

  return (
    <div className="p-8 space-y-8">
      <h1 className="text-3xl font-bold">{t("products.brands")}</h1>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
        {brands.length === 0 ? (
          <div className="col-span-full text-center py-8 text-muted-foreground">
            {t("products.no_brands_found")}
          </div>
        ) : (
          brands.map((brand) => (
            <Card
              key={brand.name}
              className="overflow-hidden hover:shadow-lg transition-shadow"
            >
              <CardContent className="p-4 flex flex-col items-center">
                <div className="relative size-24 mb-4">
                  {brand.image ? (
                    <Image
                      src={brand.image}
                      alt={brand.title}
                      fill
                      className="object-contain"
                    />
                  ) : (
                    <div className="size-full bg-muted rounded-full flex items-center justify-center text-xs text-muted-foreground">
                      {t("products.no_logo")}
                    </div>
                  )}
                </div>
                <h3
                  className="font-medium text-center truncate w-full"
                  title={brand.title}
                >
                  {brand.title}
                </h3>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
