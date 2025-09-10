"use client";
import React, { useEffect, useState } from "react";
import "antd/dist/reset.css";
import "./globals.css";
import { AntdRegistry } from "@ant-design/nextjs-registry";
import { ConfigProvider, Flex, Layout } from "antd";
import { usePathname } from "next/navigation";
import ContentArea from "./components/contentArea";
import SidebarMenu from "./components/sidebarMenu";
import { HiMenuAlt1 } from "react-icons/hi";
import { useScreenSize } from "./Hook/UseScreenSize";
import clsx from "clsx";

const { Content } = Layout;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [hideNav, setHideNav] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const { width, height } = useScreenSize();

  const authRoutes: string[] = ["/login", "/register","/"];
  const isAuthPage: boolean = authRoutes.includes(pathname);
  const LandingRoutes: string[] = ["/landingpage"];
  const isLandingPage: boolean = LandingRoutes.includes(pathname);

  const handleBurgerClick = () => {
    setHideNav((pre) => !pre);
    console.log("work");
  };

  const handleCollapse = (state: any) => {
    setCollapsed(state);
  };

  console.log(isLandingPage);

  useEffect(() => {
    if (width < 1200) {
      setHideNav(true);
    } else {
      setHideNav(false);
    }
  }, [width]);

  return (
    <html lang="en">
      <body>
        <ConfigProvider
          theme={{
            token: {
              fontFamily: "Instrument Sans, sans-serif",
            },
          }}
        >
          <AntdRegistry>
            {isLandingPage ? (
              <div
                style={{
                  height: "100vh",
                  overflow: "hidden",
                  position: "relative",
                }}
              >
                {children}
              </div>
            ) : isAuthPage ? (
              <div>{children}</div>
            ) : (
              <Layout
                style={{
                  height: "100vh",
                  overflow: "hidden",
                  position: "relative",
                }}
                className="mainLayout"
              >
                <SidebarMenu
                  hideNav={hideNav}
                  setHideNav={setHideNav}
                  handleCollapse={handleCollapse}
                />
                <div style={{ height: "100vh", width: "100%" }}>
                  <div
                    style={{
                      padding: 24,
                      margin: 0,
                      height: "100vh",
                      overflowY: "auto",
                      overflowX: "hidden",
                    }}
                    className="rightLayout"
                  >
                    <div
                      style={{
                        borderRadius: "8px",
                        minHeight: "calc(100vh - 48px)",
                      }}
                    >
                      {children}
                    </div>
                  </div>
                </div>

                <div className="object1"></div>
                <div className="object2"></div>
                <div
                  className={clsx(
                    "object3",
                    hideNav ? "hide" : "",
                    collapsed ? "width" : ""
                  )}
                ></div>
                <div className="object4"></div>
                {hideNav && (
                  <Flex align="center" gap={10} className="burgerMenu">
                    <HiMenuAlt1
                      style={{ fontSize: "24px" }}
                      onClick={handleBurgerClick}
                    />
                    <div className="sidebar-logo">
                      <span className="logo-highlight">Lithi</span>FY
                    </div>
                  </Flex>
                )}
              </Layout>
            )}
          </AntdRegistry>
        </ConfigProvider>
      </body>
    </html>
  );
}
