"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { HomeOutlined, FilterOutlined } from "@ant-design/icons";
import { useAppDispatch, useAppSelector } from "@/store/hooks/hooks";

import {
  setFilters as setFiltersAction,
  resetFilters as resetFiltersAction,
} from "@/store/slices/catalogSlice";
import { selectHasActiveFilter } from "@/store/selectors/catalog";

// PRODUCTS (Redux + Redux-Observable)
import {
  fetchProductsRequested, // action request cho epic
} from "@/store/slices/productsSlice";
import {
  selectProducts,
  selectProductsLoading,
  selectProductsError,
} from "@/store/selectors/products";

import ProductCard from "@/components/ProductCard";
import FilterPopover from "@/components/FilterPopover";
import type { Filters } from "@/types";

import {
  Breadcrumb,
  Input,
  Button,
  Row,
  Col,
  Spin,
  Alert,
  Pagination,
  Badge,
  Space,
  Card,
} from "antd";

export default function ShopClient() {
  const dispatch = useAppDispatch();

  // Redux state
  const products = useAppSelector(selectProducts);
  const loading = useAppSelector(selectProductsLoading); // "idle" | "pending" | "succeeded" | "failed"
  const error = useAppSelector(selectProductsError);

  // Lần đầu vào trang: yêu cầu epic tải danh sách sản phẩm
  useEffect(() => {
    if ((loading === "idle" || loading === "failed") && products.length === 0) {
      dispatch(fetchProductsRequested());
    }
  }, [dispatch, loading, products.length]);

  // Filters từ store
  const filters = useAppSelector((s) => s.catalog.filters);
  const hasActiveFilter = useAppSelector(selectHasActiveFilter);

  // View state
  const [q, setQ] = useState("");
  const [page, setPage] = useState(1);
  const pageSize = 12;

  // Popover filter
  const [openFilter, setOpenFilter] = useState(false);

  // Lọc + phân trang (client)
  const { visible, totalPages, totalItems } = useMemo(() => {
    const keyword = q.trim().toLowerCase();

    let arr = keyword
      ? products.filter(
          (p) =>
            p.title?.toLowerCase().includes(keyword) ||
            p.description?.toLowerCase().includes(keyword)
        )
      : products.slice();

    // Lọc theo giá & rating
    arr = arr.filter((p) => {
      const passPriceMin =
        filters.priceMin == null ? true : p.price >= filters.priceMin!;
      const passPriceMax =
        filters.priceMax == null ? true : p.price <= filters.priceMax!;
      const r = p.rating ?? 0;
      const passRatingMin =
        filters.ratingMin == null ? true : r >= filters.ratingMin!;
      const passRatingMax =
        filters.ratingMax == null ? true : r <= filters.ratingMax!;
      return passPriceMin && passPriceMax && passRatingMin && passRatingMax;
    });

    const totalItems = arr.length;
    const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
    const current = Math.min(page, totalPages);
    const start = (current - 1) * pageSize;
    const visible = arr.slice(start, start + pageSize);

    return { visible, totalPages, totalItems };
  }, [products, q, page, pageSize, filters]);

  const onChangePage = (p: number) => setPage(p);

  return (
    <div className="flex h-full min-h-0 flex-col px-6 pb-6">
      {/* Thanh trên cùng */}
      <div className="relative -mx-6 z-30 bg-white">
        <div className="mx-6 flex flex-col gap-3 py-3">
          <Breadcrumb
            items={[
              {
                title: (
                  <Link href="/">
                    <HomeOutlined /> Home
                  </Link>
                ),
              },
              { title: "Shop" },
            ]}
          />

          <div className="flex items-center gap-2">
            <Input.Search
              allowClear
              placeholder="Tìm kiếm..."
              value={q}
              onChange={(e) => {
                setQ(e.target.value);
                setPage(1);
              }}
              style={{ maxWidth: 560 }}
            />

            <Badge dot={hasActiveFilter} color="blue">
              <FilterPopover
                open={openFilter}
                onOpenChange={setOpenFilter}
                trigger={
                  <Button
                    icon={<FilterOutlined />}
                    onClick={() => setOpenFilter((v) => !v)}
                  >
                    Bộ lọc
                  </Button>
                }
                initial={filters}
                onApply={(f: Filters) => {
                  dispatch(setFiltersAction(f));
                  setPage(1);
                }}
                onReset={() => {
                  dispatch(resetFiltersAction());
                  setPage(1);
                }}
              />
            </Badge>
          </div>
        </div>
        <div className="mx-6 border-b" />
      </div>

      {/* Nội dung */}
      <div className="relative z-0 mt-4 flex-1 min-h-0">
        <Card bodyStyle={{ padding: 16 }}>
          {/* Loading + Error */}
          {loading === "pending" && products.length === 0 && (
            <div className="py-10 text-center">
              <Space direction="vertical" align="center">
                <Spin />
                <div className="text-slate-500">Đang tải…</div>
              </Space>
            </div>
          )}
          {loading === "failed" && error && products.length === 0 && (
            <Alert
              type="error"
              message="Lỗi tải sản phẩm"
              description={error}
              showIcon
            />
          )}

          {/* Grid */}
          {visible.length > 0 && (
            <>
              <Row gutter={[16, 16]}>
                {visible.map((p) => (
                  <Col key={p.id} xs={24} sm={12} xl={8}>
                    <ProductCard product={p} />
                  </Col>
                ))}
              </Row>

              {/* Pagination */}
              <div className="mt-4 flex items-center justify-center">
                <Pagination
                  current={page}
                  onChange={onChangePage}
                  pageSize={pageSize}
                  total={totalItems}
                  showSizeChanger={false}
                />
              </div>
            </>
          )}

          {/* Rỗng sau khi lọc */}
          {loading !== "pending" &&
            products.length > 0 &&
            visible.length === 0 && (
              <div className="py-10 text-center text-slate-500">
                Không có sản phẩm phù hợp.
              </div>
            )}
        </Card>
      </div>
    </div>
  );
}
