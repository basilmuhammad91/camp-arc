import {Col, Form, Input, Row, Select, Space } from "antd";
import React from "react";
import FormContentWidget from "../../../../components/FormContentWidget";
import CustomButton from "../../../../components/shared-components/CustomButton";

interface Stepper {
  title: string;
}
interface ContractFormProps {
  onNextFunc?: () => void;
  currentState: number;
  steps: Stepper[];
  onPrevFunc?: () => void;
}

const ContractForm2: React.FC<ContractFormProps> = ({
  onNextFunc,
  currentState,
  steps,
  onPrevFunc,
}) => {
  const { Option } = Select;
  const moveNext = () => {
    if (onNextFunc) {
      onNextFunc();
    }
  };
  const moveBack = () => {
    if (onPrevFunc) {
      onPrevFunc();
    }
  };
  return (
    <div className="formContentDiv" style={{ marginTop: "1.5rem" }}>
      <Form
        // form={form}
        layout="vertical"
        name="contract-request-form-2"
        // onFinish={submitForm}
      >
        <div style={{padding:"10px"}}>
          <FormContentWidget
            heading="Contract Request Form"
            paragraph="Fill out this form to request a new contract. Provide details on the type of contract, parties, terms, and any other relevant information."
          />
          <br />
          <Row gutter={[16, 16]}>
            <Col xs={24} sm={24} md={24} lg={24} xl={24}>
              <Form.Item
                name="contract_type"
                label={<div style={{ fontWeight: "600" }}>Contract Type</div>}
                // rules={rules.password}
              >
                <Select
                  style={{ width: "100%" }}
                  showSearch
                  placeholder={"Select Type"}
                  allowClear
                >
                  <Option value="Change Order">Change Order</Option>
                  <Option value="Amendant">Amendant</Option>
                  <Option value="Construction Contract">Construction Contract</Option>
                  <Option value="Design Agreement">Design Agreement</Option>
                  <Option value="Consulting Service Agreement">Consulting Service Agreement</Option>
                  <Option value="Purchase Order">Purchase Order</Option>
                </Select>
              </Form.Item>
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={24}>
              <Form.Item
                name="contract_amount"
                label={<div style={{ fontWeight: "600" }}>Contract Amount</div>}
              >
                <Input placeholder="Enter Amount" prefix={"$"}/>
              </Form.Item>
            </Col>
          </Row>
          <div style={{ marginTop: "", paddingBottom:"0.5rem" }}>
            <Space size="middle">
              {currentState < steps.length - 1 && (
                <div className="formNextBtn">
                  <CustomButton
                    btnType="submit"
                    btnName="Next Step"
                    onClickFunc={moveNext}
                  />
                </div>
              )}
              {currentState > 0 && (
                <CustomButton
                  btnType="submit"
                  btnName="Go Back"
                  onClickFunc={moveBack}
                  outlineBtn={true}
                />
              )}
            </Space>
          </div>
        </div>
      </Form>
    </div>
  );
};

export default ContractForm2;
