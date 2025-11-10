"use client";

import Link from "next/link";
import Image from "next/image";
import { Card, Rate, Typography } from "antd";
import type { Product } from "@/types";

export default function ProductCard({ product }: { product: Product }) {
  const href = `/shop/product/detail/${product.id}`;
  const img = product.thumbnail || product.images?.[0] || "/vercel.svg";
  const rating = Math.max(0, Math.min(5, Math.round(product.rating ?? 0)));

  return (
    <Link href={href} aria-label={product.title}>
      <Card hoverable bodyStyle={{ padding: 12 }}>
        <div className="relative mb-3 aspect-[4/3] overflow-hidden rounded-md bg-white">
          <Image
            src={img}
            alt={product.title}
            fill
            sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
            className="object-contain"
            priority={false}
          />
        </div>

        <Typography.Paragraph strong ellipsis={{ rows: 2 }} className="!mb-2">
          {product.title}
        </Typography.Paragraph>

        <div className="mb-2 text-[15px] font-semibold text-rose-600">
          {product.price.toLocaleString("vi-VN")} VND
        </div>

        <Rate disabled value={rating} />
      </Card>
    </Link>
  );
}
