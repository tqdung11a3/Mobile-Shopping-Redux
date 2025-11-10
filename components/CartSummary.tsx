"use client";

import { Card, Statistic, Divider, Button, Space } from "antd";

type Props = {
  subTotal: number; // đã lấy từ selector
  onClear: () => void; // dispatch(clearCart)
};

export default function CartSummary({ subTotal, onClear }: Props) {
  const vat = Math.round(subTotal * 0.1 * 100) / 100; // 10%
  const grandTotal = Math.round((subTotal + vat) * 100) / 100;

  return (
    <Card title="Tóm tắt đơn hàng" bordered>
      <Space direction="vertical" size="middle" className="w-full">
        <div className="grid grid-cols-2 gap-3">
          <Statistic
            title="Tạm tính"
            value={subTotal}
            precision={2}
            suffix=" VND"
          />
          <Statistic
            title="VAT (10%)"
            value={vat}
            precision={2}
            suffix=" VND"
          />
        </div>

        <Divider className="my-2" />

        <Statistic
          title="Tổng cộng"
          value={grandTotal}
          precision={2}
          suffix=" VND"
        />

        <Button danger block onClick={onClear}>
          Xoá toàn bộ giỏ hàng
        </Button>
      </Space>
    </Card>
  );
}
