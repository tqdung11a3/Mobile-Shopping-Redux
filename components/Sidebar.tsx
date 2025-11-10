"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { Layout, Menu, Button, Drawer, Grid, ConfigProvider } from "antd";
import {
  AppstoreOutlined,
  ShoppingCartOutlined,
  UserOutlined,
  MenuOutlined,
} from "@ant-design/icons";

const { Sider } = Layout;
const { useBreakpoint } = Grid;

type NavKey = "shop" | "cart" | "profile";

const ROUTES: Record<NavKey, string> = {
  shop: "/shop",
  cart: "/cart",
  profile: "/profile",
};

const NAV_ITEMS: { key: NavKey; label: string; icon: React.ReactNode }[] = [
  { key: "shop", label: "Shop", icon: <AppstoreOutlined /> },
  { key: "cart", label: "Cart", icon: <ShoppingCartOutlined /> },
  { key: "profile", label: "Profile", icon: <UserOutlined /> },
];

// Theme khi mở
const menuThemeExpanded = {
  components: {
    Menu: {
      itemSelectedBg: "#e6f0ff",
      itemSelectedColor: "#1677ff",
      itemHoverBg: "#f5faff",
      itemBorderRadius: 10,
      itemMarginBlock: 8,
      itemMarginInline: 8,
      itemPaddingInline: 14,
    },
  },
};

// Theme khi thu gọn
const menuThemeCollapsed = {
  components: {
    Menu: {
      itemSelectedBg: "#e6f0ff",
      itemSelectedColor: "#1677ff",
      itemHoverBg: "#f5faff",
      itemBorderRadius: 14,
      itemMarginBlock: 12,
      itemMarginInline: 8,
      itemPaddingInline: 0,
      itemIconMarginInlineEnd: 0,
      itemHeight: 56,
    },
  },
};

export default function Sidebar() {
  const pathname = usePathname() || "/";
  const router = useRouter();
  const screens = useBreakpoint();

  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("sidebar-open");
      if (saved !== null) setCollapsed(saved !== "1");
    } catch {}
  }, []);
  useEffect(() => {
    try {
      localStorage.setItem("sidebar-open", collapsed ? "0" : "1");
    } catch {}
  }, [collapsed]);

  const selectedKey = useMemo<NavKey>(() => {
    if (
      pathname === "/" ||
      pathname === "/shop" ||
      pathname.startsWith("/shop/")
    )
      return "shop";
    if (pathname === "/cart" || pathname.startsWith("/cart/")) return "cart";
    if (pathname === "/profile" || pathname.startsWith("/profile/"))
      return "profile";
    return "shop";
  }, [pathname]);

  // CHÚ Ý: label để string, không dùng <Link/>, điều hướng qua onClick
  const items = NAV_ITEMS.map((it) => ({
    key: it.key,
    icon: it.icon,
    label: it.label,
  }));

  return (
    <>
      {/* DESKTOP */}
      <div className="hidden md:block">
        <Sider
          theme="light"
          width={240}
          collapsedWidth={72}
          collapsed={collapsed}
          className="fixed left-0 h-[calc(100vh-56px)] border-r border-slate-200 bg-white [&_.ant-layout-sider-children]:!pt-0 !p-0"
          style={{ boxShadow: "0 1px 2px rgba(0,0,0,0.04)" }}
        >
          {collapsed ? (
            <div className="flex h-14 items-center justify-center">
              <Button
                type="text"
                icon={<MenuOutlined />}
                onClick={() => setCollapsed(false)}
                aria-label="Mở rộng"
                className="!text-slate-700"
              />
            </div>
          ) : (
            <div className="flex h-14 items-center justify-between px-4">
              <span className="font-extrabold tracking-wide text-slate-900">
                MENU
              </span>
              <Button
                type="text"
                icon={<MenuOutlined />}
                onClick={() => setCollapsed(true)}
                aria-label="Thu gọn"
                className="!text-slate-700"
              />
            </div>
          )}

          <ConfigProvider
            theme={collapsed ? menuThemeCollapsed : menuThemeExpanded}
          >
            <Menu
              mode="inline"
              selectedKeys={[selectedKey]}
              items={items}
              inlineCollapsed={collapsed}
              className={`!bg-white ${collapsed ? "sider-collapsed-menu" : ""}`}
              onClick={({ key }) => {
                const k = key as NavKey;
                router.push(ROUTES[k]); // <-- ĐIỀU HƯỚNG TẠI ĐÂY
              }}
            />
          </ConfigProvider>
        </Sider>

        {/* Spacer */}
        <div
          className={
            collapsed ? "hidden md:block w-[72px]" : "hidden md:block w-60"
          }
          aria-hidden
        />
      </div>

      {/* MOBILE trigger */}
      {!screens.md && (
        <Button
          className="md:!hidden fixed left-2 top-16 z-[55]"
          icon={<MenuOutlined />}
          onClick={() => setMobileOpen(true)}
          aria-label="Mở menu"
        />
      )}

      {/* MOBILE drawer */}
      <Drawer
        placement="left"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        maskStyle={{ top: 56 }}
        bodyStyle={{ padding: 0, background: "#fff" }}
        styles={{
          header: { display: "none" },
          content: { background: "#fff" },
          body: { background: "#fff" },
        }}
        push={false}
      >
        <div className="flex h-14 items-center justify-between px-4 border-b bg-white">
          <span className="font-extrabold tracking-wide text-slate-900">
            MENU
          </span>
          <Button
            type="text"
            icon={<MenuOutlined />}
            onClick={() => setMobileOpen(false)}
            aria-label="Đóng menu"
            className="!text-slate-700"
          />
        </div>

        <ConfigProvider theme={menuThemeExpanded}>
          <Menu
            mode="inline"
            selectedKeys={[selectedKey]}
            items={items}
            className="!bg-white"
            onClick={({ key }) => {
              const k = key as NavKey;
              setMobileOpen(false);
              router.push(ROUTES[k]); // <-- điều hướng mobile
            }}
          />
        </ConfigProvider>
      </Drawer>
    </>
  );
}
