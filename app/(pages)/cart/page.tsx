"use client";

import Link from "next/link";
import { useAppDispatch, useAppSelector } from "@/store/hooks/hooks";
import { changeQty, clearCart, removeItem } from "@/store/slices/cartSlice";
import { selectCartItems, selectCartSubtotal } from "@/store/selectors/cart";

import CartItem from "@/components/CartItem";
import CartSummary from "@/components/CartSummary";

import { Breadcrumb, Row, Col, Empty, Typography } from "antd";
import { HomeOutlined, ShoppingCartOutlined } from "@ant-design/icons";

const { Title } = Typography;

export default function CartPage() {
  const dispatch = useAppDispatch();

  // Dữ liệu từ Redux selectors (PersistGate đã đảm bảo rehydrate xong)
  const items = useAppSelector(selectCartItems);
  const subTotal = useAppSelector(selectCartSubtotal);

  // Handlers
  const dec = (id: number, q: number) =>
    dispatch(changeQty({ id, quantity: Math.max(1, q - 1) }));
  const inc = (id: number, q: number) =>
    dispatch(changeQty({ id, quantity: q + 1 }));
  const remove = (id: number) => dispatch(removeItem(id));
  const clear = () => dispatch(clearCart());

  return (
    <div className="px-6 pb-8">
      {/* Breadcrumb + tiêu đề */}
      <Breadcrumb
        className="mb-4"
        items={[
          {
            title: (
              <Link href="/">
                <HomeOutlined /> Home
              </Link>
            ),
          },
          { title: "Cart" },
        ]}
      />

      <div className="mx-auto max-w-6xl rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5">
        <Title level={2} className="!mb-6">
          <ShoppingCartOutlined /> Giỏ hàng của bạn
        </Title>

        {items.length === 0 ? (
          <div className="py-10 text-center">
            <Empty
              description={
                <span>
                  Giỏ hàng trống.{" "}
                  <Link href="/shop" className="text-blue-600 hover:underline">
                    Tiếp tục mua sắm
                  </Link>
                </span>
              }
            />
          </div>
        ) : (
          <Row gutter={[24, 24]}>
            {/* Danh sách sản phẩm (trái) */}
            <Col xs={24} lg={16}>
              {items.map((it) => (
                <CartItem
                  key={it.id}
                  item={it}
                  onDec={dec}
                  onInc={inc}
                  onRemove={remove}
                />
              ))}
            </Col>

            {/* Tổng kết (phải) */}
            <Col xs={24} lg={8}>
              <CartSummary subTotal={subTotal} onClear={clear} />
            </Col>
          </Row>
        )}
      </div>
    </div>
  );
}
