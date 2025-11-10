"use client";

import { useEffect, useState } from "react";
import { Popover, Form, InputNumber, Space, Button } from "antd";
import type { Filters } from "@/types";

type Props = {
  open: boolean;
  onOpenChange?: (open: boolean) => void;
  onClose?: () => void;
  onApply: (f: Filters) => void;
  onReset: () => void;
  initial?: Filters;
  trigger: React.ReactNode; // nút mở "Bộ lọc"
};

export default function FilterPopover({
  open,
  onOpenChange,
  onClose,
  onApply,
  onReset,
  initial,
  trigger,
}: Props) {
  const [form] = Form.useForm<Filters>();
  const [local, setLocal] = useState<Filters>(initial ?? {});

  // Sync state mỗi lần mở
  useEffect(() => {
    if (open) {
      const init = initial ?? {};
      setLocal(init);
      form.setFieldsValue(init);
    }
  }, [open, initial, form]);

  const apply = () => {
    onApply(local);
    onOpenChange?.(false);
    onClose?.();
  };

  const reset = () => {
    onReset();
    form.resetFields();
    setLocal({});
    onOpenChange?.(false);
    onClose?.();
  };

  const content = (
    <div style={{ width: 320, maxWidth: "calc(100vw - 32px)" }}>
      <Form
        form={form}
        layout="vertical"
        onValuesChange={(_, all) => setLocal(all)}
        onFinish={apply} // Enter để áp dụng
      >
        {/* Lọc theo giá */}
        <Form.Item label="Lọc theo giá">
          <Space direction="vertical" size={8} style={{ width: "100%" }}>
            <Form.Item name="priceMin" noStyle>
              <InputNumber placeholder="Từ" min={0} style={{ width: "100%" }} />
            </Form.Item>
            <Form.Item name="priceMax" noStyle>
              <InputNumber
                placeholder="Đến"
                min={0}
                style={{ width: "100%" }}
              />
            </Form.Item>
          </Space>
        </Form.Item>

        {/* Lọc theo đánh giá */}
        <Form.Item label="Lọc theo đánh giá">
          <Space direction="vertical" size={8} style={{ width: "100%" }}>
            <Form.Item name="ratingMin" noStyle>
              <InputNumber
                placeholder="Từ (sao)"
                min={0}
                max={5}
                step={0.1}
                style={{ width: "100%" }}
              />
            </Form.Item>
            <Form.Item name="ratingMax" noStyle>
              <InputNumber
                placeholder="Đến (sao)"
                min={0}
                max={5}
                step={0.1}
                style={{ width: "100%" }}
              />
            </Form.Item>
          </Space>
        </Form.Item>

        {/* Actions: Áp dụng (trái) | Reset (phải) */}
        <Space style={{ width: "100%", justifyContent: "flex-start" }}>
          <Button type="primary" onClick={apply}>
            Áp dụng
          </Button>
          <Button onClick={reset}>Reset</Button>
        </Space>
      </Form>
    </div>
  );

  return (
    <Popover
      open={open}
      onOpenChange={onOpenChange}
      content={content}
      placement="bottomRight"
      trigger="click"
    >
      <span>{trigger}</span>
    </Popover>
  );
}
