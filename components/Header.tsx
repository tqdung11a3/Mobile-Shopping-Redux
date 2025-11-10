"use client";

import Image from "next/image";
import Link from "next/link";

import { Layout, Badge, Avatar, Button, Tooltip } from "antd";
import {
  ShoppingCartOutlined,
  LoginOutlined,
  UserOutlined,
} from "@ant-design/icons";

import { useAppSelector } from "@/store/hooks/hooks";
import { selectCartCount } from "@/store/selectors/cart";
import { selectAuthUser } from "@/store/selectors/auth";

const { Header: AntHeader } = Layout;

export default function Header() {
  // Redux state (PersistGate đảm bảo đã rehydrate trước khi render)
  const totalQty = useAppSelector(selectCartCount);
  const user = useAppSelector(selectAuthUser);

  return (
    <header className="fixed inset-x-0 top-0 z-50 h-14">
      <AntHeader className="!h-14 !leading-[56px] !bg-cyan-50 !border-t !border-green-200">
        <div className="flex h-full items-center justify-between px-4 md:px-6">
          {/* Logo + brand */}
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="/logo.svg"
              alt="Logo"
              width={28}
              height={28}
              priority
              className="shrink-0"
            />
            <span className="font-extrabold tracking-wide text-slate-900">
              MOBILE SHOPPING
            </span>
          </Link>

          {/* Actions: Cart + Auth */}
          <div className="inline-flex items-center gap-3 md:gap-4">
            {/* Cart */}
            <Tooltip title="Giỏ hàng">
              <Link href="/cart" aria-label="Giỏ hàng">
                <Badge count={totalQty} size="small" offset={[-2, 2]}>
                  <Button shape="circle" icon={<ShoppingCartOutlined />} />
                </Badge>
              </Link>
            </Tooltip>

            {/* Auth */}
            {user ? (
              <Link
                href="/profile"
                title="Trang cá nhân"
                className="inline-flex h-9 items-center gap-2 rounded-full border border-slate-200 bg-white px-3 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                {user.image ? (
                  <img
                    src={user.image}
                    alt={user.username}
                    className="h-6 w-6 rounded-full object-cover"
                  />
                ) : (
                  <Avatar size="small" icon={<UserOutlined />} />
                )}
                <span className="max-w-[150px] truncate leading-none">
                  {user.username}
                </span>
              </Link>
            ) : (
              <Link href="/login">
                <Button type="primary" icon={<LoginOutlined />}>
                  Login
                </Button>
              </Link>
            )}
          </div>
        </div>
      </AntHeader>
    </header>
  );
}
