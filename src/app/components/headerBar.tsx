"use client";

import React from "react";
import { Layout, Menu } from "antd";
import { UserOutlined } from "@ant-design/icons";

const { Header } = Layout;

export default function HeaderBar() {
  return (
    <Header className="flex justify-between items-center bg-blue-600 px-4">
      <div className="text-white font-bold text-lg">My App</div>
      <Menu
        theme="dark"
        mode="horizontal"
        defaultSelectedKeys={["1"]}
        items={[
          { key: "1", label: "Home" },
          { key: "2", label: "About" },
          { key: "3", label: "Contact" },
        ]}
      />
      <UserOutlined className="text-white text-xl cursor-pointer" />
    </Header>
  );
}
