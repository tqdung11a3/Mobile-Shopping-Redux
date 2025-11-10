"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useAppSelector } from "@/store/hooks/hooks";
import { selectProfileVM } from "@/store/selectors/auth";

import {
  Card,
  Avatar,
  Typography,
  Row,
  Col,
  Form,
  DatePicker,
  Select,
  Input,
  Result,
} from "antd";
import dayjs, { Dayjs } from "dayjs";

const { Title, Text } = Typography;

export default function ProfilePage() {
  // PersistGate đã đảm bảo rehydrate xong trước khi render
  const vm = useAppSelector(selectProfileVM);

  // Nếu chưa đăng nhập
  if (!vm.loggedIn) {
    return (
      <div className="px-6">
        <Card className="mx-auto max-w-5xl">
          <Result
            status="info"
            title="My Profile"
            subTitle={
              <span>
                Bạn chưa đăng nhập.{" "}
                <Link href="/login" className="text-blue-600 underline">
                  Đăng nhập ngay
                </Link>
              </span>
            }
          />
        </Card>
      </div>
    );
  }

  // UI state cục bộ
  const [birthDate, setBirthDate] = useState<Dayjs | null>(
    vm.birthDate ? dayjs(vm.birthDate) : null
  );
  const [gender, setGender] = useState<"Male" | "Female">(vm.gender as any);

  useEffect(() => {
    setBirthDate(vm.birthDate ? dayjs(vm.birthDate) : null);
    setGender(vm.gender as any);
  }, [vm.birthDate, vm.gender]);

  return (
    <div className="px-6">
      <Card className="mx-auto max-w-5xl">
        <Title level={3} className="!mb-8">
          My Profile
        </Title>

        {/* Header */}
        <div className="mb-8 flex items-center gap-6">
          <Avatar
            size={112}
            src={vm.avatar}
            alt={vm.usernameUpper}
            shape="circle"
          />
          <div>
            <div className="text-[28px] font-extrabold tracking-wide">
              {vm.usernameUpper}
            </div>
            <div className="mt-1 text-[15px] text-slate-700">
              Email: <Text strong>{vm.email}</Text>
            </div>
          </div>
        </div>

        {/* Form hiển thị (không submit) */}
        <Form layout="vertical">
          <Row gutter={[24, 16]}>
            {/* Date of birth */}
            <Col xs={24} sm={6}>
              <Text type="secondary">Date of birth:</Text>
            </Col>
            <Col xs={24} sm={18}>
              <DatePicker
                className="w-full"
                value={birthDate}
                onChange={(d) => setBirthDate(d)}
                placeholder="YYYY-MM-DD"
                format="YYYY-MM-DD"
              />
            </Col>

            {/* Sex */}
            <Col xs={24} sm={6}>
              <Text type="secondary">Sex:</Text>
            </Col>
            <Col xs={24} sm={18}>
              <Select
                className="w-full"
                value={gender}
                onChange={(v) => setGender(v)}
                options={[
                  { value: "Male", label: "Male" },
                  { value: "Female", label: "Female" },
                ]}
              />
            </Col>

            {/* Company address */}
            <Col xs={24} sm={6}>
              <Text type="secondary">Address Company:</Text>
            </Col>
            <Col xs={24} sm={18}>
              <Input value={vm.companyAddr} readOnly variant="borderless" />
            </Col>

            {/* Home address */}
            <Col xs={24} sm={6}>
              <Text type="secondary">Address Home:</Text>
            </Col>
            <Col xs={24} sm={18}>
              <Input value={vm.homeAddr} readOnly variant="borderless" />
            </Col>
          </Row>
        </Form>
      </Card>
    </div>
  );
}
