"use client";

import { Form, Input, Button, Typography } from "antd";
import { useRouter } from "next/navigation";
import Image from "next/image";
import styles from "../login/login.module.css"; // reuse same CSS
import NextLink from "next/link"; 

const { Title, Text, Link } = Typography;

export default function RegisterPage() {
  const router = useRouter();

  const onFinish = (values: any) => {
    console.log("Register Success:", values);
    router.push("/dashboard");
  };

  return (
    <div className={styles.container}>
      <div className={styles.left}>
        <div className={styles.formBox}>
          <Title
            level={3}
            style={{ textAlign: "center", marginBottom: 10, fontWeight: 600 }}
          >
            Create an account
          </Title>
          <div className={styles.subtext}>
            Enter your details to create account
          </div>

          <Form
            name="register"
            layout="vertical"
            onFinish={onFinish}
            style={{ marginTop: 30 }}
            autoComplete="off"
          >
            <Form.Item
              name="name"
              rules={[
                { required: true, message: "Please enter your full name" },
              ]}
            >
              <Input size="large" placeholder="Full Name" autoComplete="name" />
            </Form.Item>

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
                autoComplete="email"
              />
            </Form.Item>

            <Form.Item
              name="password"
              rules={[
                { required: true, message: "Please enter your password" },
              ]}
            >
              <Input.Password
                size="large"
                placeholder="Password"
                autoComplete="new-password"
              />
            </Form.Item>

            <Form.Item
              name="confirmPassword"
              dependencies={["password"]}
              rules={[
                { required: true, message: "Please confirm your password" },
                ({ getFieldValue }) => ({
                  validator(_, value) {
                    if (!value || getFieldValue("password") === value) {
                      return Promise.resolve();
                    }
                    return Promise.reject(new Error("Passwords do not match"));
                  },
                }),
              ]}
            >
              <Input.Password
                size="large"
                placeholder="Confirm Password"
                autoComplete="new-password"
              />
            </Form.Item>

            <Form.Item>
              <Button
                type="primary"
                htmlType="submit"
                block
                size="large"
                className={styles.loginBtn}
              >
                Register
              </Button>
            </Form.Item>
          </Form>

          <div className={styles.footerText}>
            <Text>Already have an account?</Text>{" "}
            <NextLink href="/login" className={styles.customLink}>
              Login
            </NextLink>
          </div>
        </div>
      </div>

      <div className={styles.right}>
        <Image
          src="/images/login.png"
          alt="Register Background"
          fill
          priority
        />

        <div className={styles.rightOverlay}>
          <div className={styles.brandTitle}  style={{
              color: "#f46d1d",
              marginBottom: "20px",
              fontWeight: "600",
            }}><NextLink href="/">FETRO</NextLink></div>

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
