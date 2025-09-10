"use client";

import { Form, Input, Button, Typography } from "antd";
import { useRouter } from "next/navigation";
import { LockOutlined, MailOutlined } from "@ant-design/icons";
import Image from "next/image";
import styles from "./login.module.css";
import NextLink from "next/link"; 
const { Title, Text, Link } = Typography;

export default function LoginPage() {
  const router = useRouter();

  const onFinish = (values: any) => {
    if (values.email === "admin@test.com" && values.password === "1234") {
      router.push("/dashboard");
    } else {
      alert("Invalid login");
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.left}>
        <div className={styles.formBox}>
          <Title
            level={3}
            style={{ textAlign: "center", marginBottom: 10, fontWeight: 600 }}
          >
            Login to continue
          </Title>
          <div className={styles.subtext}>
            Enter your login details to continue
          </div>

          <Form
            name="login"
            layout="vertical"
            onFinish={onFinish}
            style={{ marginTop: 30 }}
          >
            <Form.Item
              name="email"
              rules={[
                { required: true, message: "Please enter your email" },
                { type: "email", message: "Enter a valid email" },
              ]}
            >
              <Input
                size="large"
                placeholder="Enter email"
                autoComplete="new-email"
              />
            </Form.Item>

            <Form.Item
              name="password"
              rules={[
                { required: true, message: "Please enter your password" },
              ]}
            >
              <Input.Password
                placeholder="Enter password"
                size="large"
                autoComplete="new-password"
              />
            </Form.Item>

            <div className={styles.extra}>
              <NextLink href="/forgot-password" className={styles.customLink}>
                Forgot password?
              </NextLink>
            </div>

            <Form.Item>
              <Button
                type="primary"
                htmlType="submit"
                block
                size="large"
                className={styles.loginBtn}
              >
                Login
              </Button>
            </Form.Item>
          </Form>

          <div className={styles.footerText}>
            <Text>Don’t have an account?</Text>{" "}
            <NextLink href="/register" className={styles.customLink}>
              Create Account
            </NextLink>
          </div>
        </div>
      </div>

      <div className={styles.right}>
        <Image src="/images/login.png" alt="Login Background" fill priority />

        <div className={styles.rightOverlay}>
          <div
            style={{
              color: "#f46d1d",
              marginBottom: "20px",
              fontWeight: "600",
            }}
          >
           <NextLink href="/">FETRO</NextLink> 
          </div>

          <div className={styles.brand}>
            <strong>44.01</strong>
            <span style={{ color: "#070808" }}>’s Digital MRV</span>
          </div>
          <div className={styles.subtitle}>
            An AI-Based Carbon Removal Platform
          </div>
        </div>
      </div>
    </div>
  );
}
