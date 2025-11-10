// app/layout.tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";

// Import reset & globals CHỈ ở root
import "antd/dist/reset.css";
import "./globals.css";

import { AntdRegistry } from "@ant-design/nextjs-registry";
import { ConfigProvider, App as AntApp } from "antd";
import viVN from "antd/locale/vi_VN";
import Providers from "@/providers/Providers";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Mobile Shopping",
  description: "Demo app",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi" className="h-full">
      <body className={`${inter.className} h-full`}>
        <Providers>
          <AntdRegistry>
            <ConfigProvider
              locale={viVN}
              theme={{ token: { colorPrimary: "#2563eb", borderRadius: 10 } }}
            >
              <AntApp>{children}</AntApp>
            </ConfigProvider>
          </AntdRegistry>
        </Providers>
      </body>
    </html>
  );
}
