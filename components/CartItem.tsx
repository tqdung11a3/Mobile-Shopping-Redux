"use client";

import Image from "next/image";
import type { CartItem as TCartItem } from "@/types/cart";
import { Card, Button, InputNumber, Popconfirm, Space, Typography } from "antd";
import { MinusOutlined, PlusOutlined, DeleteOutlined } from "@ant-design/icons";

type Props = {
  item: TCartItem;
  onDec: (id: number, q: number) => void;
  onInc: (id: number, q: number) => void;
  onRemove: (id: number) => void;
};

const { Text, Paragraph } = Typography;

export default function CartItem({ item, onDec, onInc, onRemove }: Props) {
  return (
    <Card size="small" className="mb-4" bodyStyle={{ padding: 16 }}>
      <div className="flex items-start gap-4">
        {/* Ảnh sản phẩm */}
        <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-md bg-white ring-1 ring-slate-200">
          <Image
            src={item.thumbnail || "/vercel.svg"}
            alt={item.title}
            fill
            className="object-contain p-1"
          />
        </div>

        {/* Thông tin */}
        <div className="min-w-0 flex-1">
          <Paragraph
            ellipsis={{ rows: 2 }}
            className="!mb-1 !font-semibold !text-base"
          >
            {item.title}
          </Paragraph>

          {item.description && (
            <Paragraph
              type="secondary"
              ellipsis={{ rows: 2 }}
              className="!mb-2"
            >
              {item.description}
            </Paragraph>
          )}

          <Text strong className="!text-base">
            {item.price.toFixed(2)} VND
          </Text>

          {/* Điều khiển số lượng */}
          <div className="mt-3">
            <Space.Compact>
              <Button
                aria-label="Giảm số lượng"
                icon={<MinusOutlined />}
                onClick={() => onDec(item.id, item.quantity)}
              />
              <InputNumber
                readOnly
                value={item.quantity}
                min={1}
                controls={false}
                className="!w-16 text-center"
              />
              <Button
                aria-label="Tăng số lượng"
                icon={<PlusOutlined />}
                onClick={() => onInc(item.id, item.quantity)}
              />
            </Space.Compact>
          </div>
        </div>

        {/* Xoá 1 dòng */}
        <div className="pt-1">
          <Popconfirm
            title="Xoá sản phẩm"
            description="Bạn chắc chắn muốn xoá sản phẩm này khỏi giỏ hàng?"
            okText="Xoá"
            cancelText="Huỷ"
            onConfirm={() => onRemove(item.id)}
          >
            <Button danger icon={<DeleteOutlined />}>
              Xoá
            </Button>
          </Popconfirm>
        </div>
      </div>
    </Card>
  );
}
