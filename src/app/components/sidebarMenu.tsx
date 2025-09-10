"use client";

import React, { useEffect, useState } from "react";
import NextLink from "next/link"; 
import { Layout, Menu, Avatar, Flex } from "antd";
import { usePathname } from "next/navigation";
import {
  AppstoreOutlined,
  DatabaseOutlined,
  LogoutOutlined,
  MenuUnfoldOutlined,
  MenuFoldOutlined,
} from "@ant-design/icons";
import "../Styles/sideBarMenu.css";
import { IoChevronForwardCircle } from "react-icons/io5";
import { useRouter } from "next/navigation";
import { useScreenSize } from "../Hook/UseScreenSize";
import { MdKeyboardArrowRight } from "react-icons/md";
import { HiMenuAlt1, HiOutlineLogout } from "react-icons/hi";
import clsx from "clsx";
import { IoMdClose } from "react-icons/io";

const { Sider } = Layout;
type SidebarMenuProps = {
  hideNav: boolean;
  setHideNav: React.Dispatch<React.SetStateAction<boolean>>;
  handleCollapse: Function;
};

export default function SidebarMenu({
  hideNav,
  setHideNav,
  handleCollapse,
}: SidebarMenuProps) {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();
  const { width, height } = useScreenSize();
  const router = useRouter();

  const handleOnselect = ({ key }: { key: string }) => {
    switch (key) {
      case "1":
        router.push("/process");
        break;
      case "2":
        router.push("/carbon-data-management");
        break;
      default:
        break;
    }
  };

  useEffect(() => {
    if (width < 1200) {
      setCollapsed(false);
    }
  }, [width]);

  useEffect(() => {
    handleCollapse(collapsed);
  }, [collapsed]);

  // map routes to menu keys
  const menuKeyMap: Record<string, string> = {
    "/process": "1",
    "/carbon-data-management": "2",
  };

  const items = [
    {
      key: "1",
      icon: <AppstoreOutlined style={{fontSize:'18px'}}/>,
      label: <NextLink href="/process">Process</NextLink>,
    },
    {
      key: "2",
      icon: <DatabaseOutlined style={{fontSize:'18px'}}/>,
      label: <NextLink href="/carbon-data-management">Carbon Data Management</NextLink>,
    },
  ];

  return (
    <div className={clsx("siderContainer", hideNav ? "hideNav" : "showNav")}>
      <Sider
        // trigger={null} // disable default trigger
        collapsible
        collapsed={collapsed}
        collapsedWidth="64"
        width="260"
        // className={`custom-sider ${collapsed ? "collapsed" : ""}`}
        className={clsx("custom-sider", collapsed ? "collapsed" : "")}
      >
        {/* Logo */}
        <NextLink href="/">
          <div className="sidebar-logo">
            <span className="logo-highlight">Lithi</span>FY
          </div>
        </NextLink>

        {/* Menu */}
        <Menu
          mode="inline"
          selectedKeys={[menuKeyMap[pathname] || "1"]}
          items={items}
          onSelect={handleOnselect}
          className="custom-menu"
        />

        {/* Profile Section */}
        <div className="sidebar-profile">
          <div className="profile-info">
            <Avatar src="https://i.pravatar.cc/40" size={40} />
            {!collapsed && (
              <div className="profile-text">
                <p className="profile-name">Maria Thomas</p>
                <p className="profile-email">maria.thomas@example.com</p>
              </div>
            )}
          </div>
          <HiOutlineLogout className="logout-icon" />
        </div>

        {/* Custom Collapse Button */}
        <div
          className="custom-collapse-btn"
          onClick={() => setCollapsed(!collapsed)}
          // style={{ display: `${width < 1200 ? "none" : "block"}` }}
        >
          <MdKeyboardArrowRight
            style={{
              transform: collapsed ? "rotate(180deg)" : "rotate(0deg)",
              transition: "transform 0.3s ease",
              fontSize: "24px",
              color: "black", // optional custom color
            }}
          />
        </div>

        <div className={clsx("closeBtn")} onClick={() => setHideNav(true)}>
          <IoMdClose style={{ fontSize: "20px" }} />
        </div>
      </Sider>
    </div>
  );
}
