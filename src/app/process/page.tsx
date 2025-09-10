"use client";

import { useState } from "react";
import {
  Button,
  Card,
  List,
  Select,
  Steps,
  StepsProps,
  Upload,
  Typography,
  Input,
} from "antd";
import Search from "antd/es/input/Search";
import {
  DownOutlined,
  FullscreenExitOutlined,
  CloseOutlined,
  UploadOutlined,
  ApiOutlined,
  FileTextOutlined,
} from "@ant-design/icons";
import { MdCheckCircleOutline } from "react-icons/md";
import type { UploadFile } from "antd/es/upload/interface";
import "./page.css";
import { RiUploadCloud2Fill } from "react-icons/ri";
import { GoCheckCircleFill } from "react-icons/go";
import { useScreenSize } from "../Hook/UseScreenSize";
import StepProgress from "../components/StepProgress";
const { Title, Text } = Typography;

const { Option } = Select;
const { Dragger } = Upload;

const storageOptions: string[] = [
  "Geological Carbon Storage",
  "Terrestrial / Biogenic Storage",
  "Ocean-Based Storage",
  "Engineered / Industrial Storage",
  "Emerging / Hybrid",
];

type OptionKey = "file" | "api" | "manual";

interface Option {
  key: OptionKey;
  label: string;
  icon: React.ReactNode;
}

// const steps: StepsProps["items"] = [
//   {
//     description: "Credit Registry",
//   },
//   {
//     description: "Data Mapping",
//   },
//   {
//     description: "Monitoring",
//   },
//   {
//     description: "AI-Quality Check",
//   },
//   {
//     description: "Data Validation",
//   },
// ];

const steps = [
  "Credit Registry",
  "Data Mapping",
  "Monitoring",
  "AI-Quality Check",
  "Data Validation",
];

export default function ProcessPage() {
  const [fileList, setFileList] = useState<UploadFile[]>([]);

  const [active, setActive] = useState<OptionKey>("file");
  const [current, setCurrent] = useState<number>(0);
  const { width, height } = useScreenSize();

  const options: Option[] = [
    { key: "file", label: "File Upload", icon: <UploadOutlined /> },
    { key: "api", label: "API Connection", icon: <ApiOutlined /> },
    { key: "manual", label: "Manual Input", icon: <FileTextOutlined /> },
  ];

  const handleRemove = (uid: string) => {
    setFileList((prev) => prev.filter((file) => file.uid !== uid));
  };

  const props = {
    multiple: true,
    showUploadList: false,
    fileList,
    beforeUpload: (file: UploadFile) => {
      setFileList((prev) => [...prev, file]);
      return false;
    },
    onRemove: (file: UploadFile) => {
      handleRemove(file.uid);
    },
  };

  const handleContinue = () => {
    setCurrent(1);
  };

  // custom dot renderer
  const customDot: StepsProps["progressDot"] = (dot, { index }) => {
    const isActive = index === current;
    const isFinished = index < current;

    return (
      <span
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: 24,
          height: 24,
          borderRadius: "50%",
          border: isActive ? "5px solid #E26A2C" : "none",
          boxShadow: isActive
            ? "0px 0px 10px 0 rgba(255, 122, 26, 0.7)"
            : "none",
          backgroundColor: isFinished ? "#fff" : isActive ? "white" : "#f3c8a4",
          boxSizing: "border-box",
        }}
      >
        {isFinished ? (
          <GoCheckCircleFill
            style={{
              fontSize: "24px",
              color: "#E26A2C",
            }}
          />
        ) : (
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              backgroundColor: isActive ? "white" : "#f3c8a4",
            }}
          />
        )}
      </span>
    );
  };

  return (
    <div className="page">
      <div className="stepsCon">
        {/* <Steps
          progressDot={customDot}
          current={current}
          // direction={width < 780 ? "vertical" : "horizontal"}
          items={steps}
          onChange={(value) => setCurrent(value)}
        /> */}

        <StepProgress steps={steps} currentStep={current} setCurrent={setCurrent}/>
      </div>

      {current === 0 && (
        <section>
          <Card className="InputCard">
            <h4 className="cardHeading">Select Registry</h4>
            <div className="cardContent">
              <Select
                defaultValue="ISOMATRIC"
                className="customSelect"
                variant="borderless"
                style={{
                  minWidth: 100,
                  border: "none",
                  boxShadow: "none",
                }}
                prefix={<FullscreenExitOutlined style={{ fontSize: "18px" }} />}
                suffixIcon={
                  <div className="selectSuffix">
                    <DownOutlined style={{ fontSize: "12px" }} />
                  </div>
                }
              >
                <Option value="jack">Jack</Option>
                <Option value="lucy">Lucy</Option>
                <Option value="yiminghe">Yiminghe</Option>
                <Option value="disabled" disabled>
                  Disabled
                </Option>
              </Select>

              <div className="searchInputCon">
                <Search
                  placeholder="input search text"
                  enterButton="Search"
                  className="searchInput"
                  size="large"
                  variant="borderless"
                />
                <div className="verifiedTag">
                  <MdCheckCircleOutline
                    style={{ fontSize: "18px", color: "#00C22A" }}
                  />
                  <p>Verified</p>
                </div>
              </div>
            </div>
          </Card>

          <Card className="InputCard">
            <h4 className="cardHeading">Select Storage</h4>
            <div className="cardContent">
              <div className="tagFlex">
                {storageOptions.map((item, index) => (
                  <div key={index} className="tagCon">
                    <p>{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </Card>

          <Button
            type="primary"
            style={{ backgroundColor: "#ff7a1a" }}
            onClick={handleContinue}
          >
            Continue
          </Button>
        </section>
      )}

      {current === 1 && (
        <section className="fileUploadContainer">
          <Card className="upload-options-card">
            {options.map((opt) => (
              <div
                key={opt.key}
                className={`option-item ${active === opt.key ? "active" : ""}`}
                onClick={() => setActive(opt.key)}
              >
                <span className="icon">{opt.icon}</span>
                <span className="label">{opt.label}</span>
              </div>
            ))}
          </Card>

          {/* file */}
          {active === "file" && (
            <Card className="InputCard">
              <div className="DocumentUpload">
                <div className="container">
                  <div className="draggerCon">
                    <Dragger {...props}>
                      <div style={{ marginBottom: "20px" }}>
                        <RiUploadCloud2Fill
                          style={{ fontSize: "40px", color: "#ff7a1a" }}
                        />
                      </div>

                      <Button type="text">
                        <span
                          style={{
                            color: "#8B9B43",
                            fontWeight: "500",
                            textDecoration: "underline",
                          }}
                        >
                          Click here
                        </span>
                        <span
                          style={{
                            color: "black",
                            textDecoration: "none",
                            fontWeight: "400",
                          }}
                        >
                          or Drag & Drop to Upload Files
                        </span>
                      </Button>
                    </Dragger>
                  </div>

                  <List
                    itemLayout="horizontal"
                    dataSource={fileList}
                    className="fileList"
                    renderItem={(file) => (
                      <List.Item
                        className="fileItem"
                        actions={[
                          <CloseOutlined
                            key="remove"
                            className="removeIcon"
                            onClick={() => handleRemove(file.uid)}
                          />,
                        ]}
                      >
                        <List.Item.Meta
                          title={<span className="fileName">{file.name}</span>}
                          description={
                            <span className="fileSize">
                              {file.size
                                ? `${(file.size / 1024 / 1024).toFixed(2)} MB`
                                : ""}
                            </span>
                          }
                        />
                      </List.Item>
                    )}
                  />
                </div>
              </div>
            </Card>
          )}

          {/* API Connection */}
          {active === "api" && (
            <Card className="customCard">
              <Title level={5} style={{ marginBottom: "4px" }}>
                API Connection
              </Title>
              <Text
                type="secondary"
                style={{ display: "block", marginBottom: "16px" }}
              >
                Connect directly to external API for data mapping.
              </Text>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                }}
              >
                <Input placeholder="Enter API Endpoint" size="large" />
                <Input placeholder="Enter API Key" size="large" />

                <Button
                  type="primary"
                  style={{ backgroundColor: "#ff7a1a", width: "fit-content" }}
                  // onClick={handleContinue}
                >
                  Proceed for Monitoring
                </Button>
              </div>
            </Card>
          )}
          {/* API Connection */}
          {active === "manual" && (
            <Card className="customCard">
              <Title level={5} style={{ marginBottom: "4px" }}>
                Manual Input
              </Title>
            </Card>
          )}
        </section>
      )}

      {current === 2 && (
        <div
          style={{ fontSize: "16px", fontWeight: "500", color: "#07080880" }}
        >
          Monitoring
        </div>
      )}
      {current === 3 && (
        <div
          style={{ fontSize: "16px", fontWeight: "500", color: "#07080880" }}
        >
          AI Quality Check
        </div>
      )}
      {current === 4 && (
        <div
          style={{ fontSize: "16px", fontWeight: "500", color: "#07080880" }}
        >
          Data Validation
        </div>
      )}
    </div>
  );
}
