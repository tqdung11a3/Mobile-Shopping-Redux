"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useAppDispatch, useAppSelector } from "@/store/hooks/hooks";
import { addItem } from "@/store/slices/cartSlice";

import Link from "next/link";
import { HomeOutlined, ShopOutlined } from "@ant-design/icons";

import {
  Breadcrumb,
  Row,
  Col,
  Image as AntImage,
  Space,
  Typography,
  Rate,
  Button,
  Card,
  Skeleton,
  Result,
  App as AntApp,
} from "antd";

const { Title, Paragraph, Text } = Typography;

// Redux: selectors & action (Redux-Observable)
import {
  makeSelectProductById,
  selectProductsLoading,
  selectProductsError,
} from "@/store/selectors/products";
import {
  fetchProductByIdRequested, // <-- action request để epic xử lý API
} from "@/store/slices/productsSlice";

import type { Product } from "@/types";

type Props = { productId: number };

export default function ProductDetailClient({ productId }: Props) {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { message } = AntApp.useApp();

  // Lấy product theo id từ store (memo selector theo productId)
  const selectById = useMemo(
    () => makeSelectProductById(productId),
    [productId]
  );
  const product = useAppSelector(selectById);
  const loading = useAppSelector(selectProductsLoading); // "idle" | "pending" | "succeeded" | "failed"
  const error = useAppSelector(selectProductsError);

  // Nếu chưa có dữ liệu -> yêu cầu epic fetch chi tiết
  useEffect(() => {
    if (!product) {
      dispatch(fetchProductByIdRequested({ id: productId }));
    }
  }, [dispatch, productId, product]);

  // Ảnh chính
  const [mainImage, setMainImage] = useState<string>("");

  // Đồng bộ ảnh chính khi product thay đổi
  useEffect(() => {
    if (!product) return;
    const next = product.images?.[0] ?? product.thumbnail ?? "/placeholder.png";
    setMainImage(next);
  }, [product]);

  // Trạng thái tải
  if (!product && loading === "pending") {
    return (
      <Card>
        <Skeleton active paragraph={{ rows: 6 }} />
      </Card>
    );
  }
  if (!product && error) {
    return (
      <Result
        status="error"
        title="Không tải được sản phẩm"
        subTitle={error}
        extra={
          <Button type="primary" onClick={() => router.push("/shop")}>
            Quay lại Shop
          </Button>
        }
      />
    );
  }
  if (!product) {
    return (
      <Result
        status="info"
        title="Không có dữ liệu sản phẩm"
        extra={
          <Button type="primary" onClick={() => router.push("/shop")}>
            Về trang Shop
          </Button>
        }
      />
    );
  }

  const ratingRaw = product.rating ?? 0;
  const ratingRounded = Math.round(ratingRaw);

  const handleAddToCart = () => {
    const p: Product = product;
    dispatch(
      addItem({
        id: p.id,
        title: p.title,
        price: p.price,
        thumbnail: p.thumbnail,
        quantity: 1,
      })
    );
    message.success("Đã thêm vào giỏ hàng");
  };

  const handleBuyNow = () => {
    handleAddToCart();
    router.push("/cart");
  };

  return (
    <Space direction="vertical" size={16} className="w-full">
      {/* Breadcrumb */}
      <Breadcrumb
        items={[
          {
            title: (
              <Link href="/">
                <HomeOutlined /> Home
              </Link>
            ),
          },
          {
            title: (
              <Link href="/shop">
                <ShopOutlined /> Shop
              </Link>
            ),
          },
          { title: product.title },
        ]}
      />

      <Card>
        <Row gutter={[32, 24]}>
          {/* Cột ảnh */}
          <Col xs={24} lg={12}>
            <Space direction="vertical" size={12} className="w-full">
              <div className="rounded-lg border p-2">
                <AntImage
                  src={mainImage || "/placeholder.png"}
                  alt={product.title}
                  width="100%"
                  preview={false}
                  className="!w-full !h-auto"
                />
              </div>

              <Space wrap size={8}>
                {(product.images ?? []).slice(0, 6).map((img, idx) => {
                  const active = mainImage === img;
                  return (
                    <Button
                      key={idx}
                      type={active ? "primary" : "default"}
                      ghost={active}
                      onClick={() => setMainImage(img)}
                      style={{
                        padding: 4,
                        borderRadius: 8,
                        borderColor: active ? "#1677ff" : undefined,
                      }}
                    >
                      <AntImage
                        src={img}
                        alt={`${product.title} ${idx + 1}`}
                        width={80}
                        height={80}
                        preview={false}
                        style={{ objectFit: "cover", borderRadius: 6 }}
                      />
                    </Button>
                  );
                })}
              </Space>
            </Space>
          </Col>

          {/* Cột thông tin */}
          <Col xs={24} lg={12}>
            <Title level={3} className="!mb-2">
              {product.title}
            </Title>

            {product.description && (
              <Paragraph type="secondary" className="!mb-6">
                {product.description}
              </Paragraph>
            )}

            <Space direction="vertical" size={8} className="w-full !mb-4">
              <Text strong style={{ fontSize: 22 }}>
                {product.price.toLocaleString("vi-VN")} VND
              </Text>
              <Space align="center">
                <Rate disabled value={ratingRounded} />
                <Text type="secondary">
                  ({Number(ratingRaw).toFixed(1)} / 5)
                </Text>
              </Space>
            </Space>

            <Space size={12} wrap>
              <Button type="primary" size="large" onClick={handleBuyNow}>
                Mua ngay
              </Button>
              <Button
                size="large"
                onClick={handleAddToCart}
                style={{
                  background: "#00DD66",
                  color: "white",
                  borderColor: "#00DD66",
                }}
              >
                Thêm vào giỏ hàng
              </Button>
            </Space>
          </Col>
        </Row>
      </Card>
    </Space>
  );
}
