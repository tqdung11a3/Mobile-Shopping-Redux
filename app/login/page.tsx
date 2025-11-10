"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hooks/hooks";

import {
  loginRequested, // action (được epic lắng nghe)
  selectAuthLoading,
  selectAuthError,
  selectAuthUser,
} from "@/store/slices/authSlice";

import {
  Card,
  Form,
  Input,
  Checkbox,
  Button,
  Typography,
  Alert,
  Space,
  App as AntApp,
} from "antd";
import { UserOutlined, LockOutlined } from "@ant-design/icons";

export default function LoginPage() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const search = useSearchParams();
  const { message } = AntApp.useApp();

  // Redux state
  const loading = useAppSelector(selectAuthLoading);
  const error = useAppSelector(selectAuthError);
  const user = useAppSelector(selectAuthUser);

  // local UI state
  const [remember, setRemember] = useState(false);
  const [form] = Form.useForm();

  // Nếu đã đăng nhập -> chuyển ngay (tránh hiện form vô ích)
  const redirected = useRef(false);
  useEffect(() => {
    if (user && !redirected.current) {
      redirected.current = true;
      const next = search.get("next") || "/";
      message.success("Đăng nhập thành công");
      router.replace(next);
    }
  }, [user, message, router, search]);

  // Submit: chỉ dispatch yêu cầu, Epic lo API + cập nhật store
  const onFinish = (values: { username: string; password: string }) => {
    if (loading === "pending") return; // chặn double click
    dispatch(
      loginRequested({
        username: values.username.trim(),
        password: values.password,
        remember,
      })
    );
  };

  // Khi người dùng sửa form, ẩn Alert lỗi cho gọn
  const onValuesChange = () => {};

  return (
    <div
      className="min-h-screen w-full"
      style={{ background: "linear-gradient(180deg,#18a3ff 0%,#0a70d9 100%)" }}
    >
      {/* Dùng grid để canh giữa dọc/ngang, không bị khoảng trắng đáy */}
      <div className="mx-auto grid min-h-screen place-items-center px-4">
        <Card
          className="w-full max-w-md"
          bodyStyle={{ padding: 28 }}
          style={{ borderRadius: 16 }}
        >
          <Space direction="vertical" size={16} className="w-full">
            {/* Logo */}
            <div className="flex w-full justify-center">
              <div className="relative h-20 w-20 overflow-hidden rounded-full bg-white shadow ring-1 ring-black/10">
                <Image
                  src="/logo.svg"
                  alt="Logo"
                  fill
                  className="object-contain p-3"
                  priority
                />
              </div>
            </div>

            <Typography.Title level={3} className="!text-center !mb-1">
              Đăng nhập
            </Typography.Title>

            {error ? <Alert type="error" message={error} showIcon /> : null}

            <Form
              form={form}
              name="login"
              layout="vertical"
              autoComplete="off"
              onFinish={onFinish}
              onValuesChange={onValuesChange}
              initialValues={{ username: "", password: "" }}
            >
              <Form.Item
                label="Tên đăng nhập"
                name="username"
                rules={[{ required: true, message: "Hãy nhập tên đăng nhập" }]}
              >
                <Input
                  size="large"
                  placeholder="Tên đăng nhập"
                  prefix={<UserOutlined />}
                  autoFocus
                />
              </Form.Item>

              <Form.Item
                label="Mật khẩu"
                name="password"
                rules={[{ required: true, message: "Hãy nhập mật khẩu" }]}
              >
                <Input.Password
                  size="large"
                  placeholder="Mật khẩu"
                  prefix={<LockOutlined />}
                />
              </Form.Item>

              <div className="mb-2 flex items-center justify-between">
                <Checkbox
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                >
                  Lưu đăng nhập
                </Checkbox>
                <Link href="#" className="text-[14px]">
                  Bạn quên mật khẩu?
                </Link>
              </div>

              <Button
                type="primary"
                htmlType="submit"
                size="large"
                loading={loading === "pending"}
                block
              >
                {loading === "pending" ? "Đang đăng nhập…" : "Đăng nhập"}
              </Button>
            </Form>
          </Space>
        </Card>
      </div>
    </div>
  );
}
