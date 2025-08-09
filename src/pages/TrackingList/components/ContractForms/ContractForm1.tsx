import { Button, Col, Form, FormProps, Input, Row, Select } from "antd";
import React, { useEffect } from "react";
import FormContentWidget from "../../../../components/FormContentWidget";
import CustomButton from "../../../../components/shared-components/CustomButton";
import { setOpenModal } from "../../../../redux/slices/ModalSlice";
import { useAppDispatch } from "../../../../utils/ReduxUtils";

interface Stepper {
  title: string;
}
interface ContractFormProps {
  onNextFunc: () => void;
  currentState: number;
  steps: Stepper[];
}

const entityList = [
  { id: 101, name: "Albany" },
  { id: 102, name: "Elliot" },
  { id: 103, name: "Dexter" },
  { id: 104, name: "Balboa" },
  { id: 105, name: "Oberlin" },
];

const ContractForm1: React.FC<ContractFormProps> = ({
  onNextFunc,
  currentState,
  steps,
}) => {
  const [form] = Form.useForm();
  const { Option } = Select;
  const moveNext = () => {
    if (onNextFunc) {
      onNextFunc();
    }
  };
  const dispatchApp = useAppDispatch();
  const submitForm1 = (values: any) => {
    console.log("form1===", values);
  };

  const onChangeEntity = (value: any, option: any) => {
    console.log(value, option.props.dataObject);
    form.setFieldsValue({ entity_name: option.props.dataObject.name });
  };
  React.useEffect(() => {
    form.resetFields([])
  }, [])
  


  return (
    <div className="formContentDiv" style={{ marginTop: "1.5rem" }}>
      <div style={{ padding: "10px" }}>
        <FormContentWidget
          heading="Contract Request Form"
          paragraph="Fill out this form to request a new contract. Provide details on the type of contract, parties, terms, and any other relevant information."
        />
        <br />
        <Form
          layout="vertical"
          name="contract-request-form"
          form={form}
          onFinish={submitForm1}
        >
          <Row gutter={[16, 16]}>
            <Col xs={24} sm={20} md={12} lg={12} xl={12}>
              <Form.Item
                name="entity"
                label={<div style={{ fontWeight: "600" }}>Entity</div>}
              >
                <Select
                  style={{ width: "100%" }}
                  showSearch
                  optionFilterProp="children"
                  placeholder={"Select Entity"}
                  filterOption={(input, option) =>
                    option?.children
                      ?.toLowerCase()
                      .toUpperCase()
                      .includes(input.toLowerCase().toUpperCase())
                  }
                  onChange={onChangeEntity}
                >
                  {entityList &&
                    entityList.map((item) => (
                      <Option value={item.id} key={item.id} dataObject={item}>
                        {item.id}
                      </Option>
                    ))}
                </Select>
              </Form.Item>
            </Col>
            <Col xs={24} sm={20} md={12} lg={12} xl={12}>
              <Form.Item
                name="entity_name"
                label={<div style={{ fontWeight: "600" }}>Entity Name</div>}
              >
                <Input placeholder="Entity Name" />
              </Form.Item>
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={24}>
              <Form.Item
                name="vendor_contractor"
                label={
                  <div style={{ fontWeight: "600" }}>Vendor/Contractor</div>
                }
              >
                <Select
                  style={{ width: "100%" }}
                  showSearch
                  placeholder={"Select Vendor"}
                  allowClear
                >
                  <Option value="24 Restore">24 Restore</Option>
                  <Option value="A&D Automatic Gate Company">
                    A&D Automatic Gate Company
                  </Option>
                  <Option value="AKRF, INC.">AKRF, INC.</Option>
                  <Option value="Access Comunications">
                    Access Comunications
                  </Option>
                  <Option value="3IN1 Control, Inc.">3IN1 Control, Inc.</Option>
                  <Option value="A Plus KLeaning">A Plus KLeaning</Option>
                  <Option value="ABBAE">ABBAE</Option>
                </Select>
              </Form.Item>
            </Col>
          </Row>
          <div style={{ marginTop: "", paddingBottom: "0.5rem" }}>
            {currentState < steps.length - 1 && (
              <div className="formNextBtn">
                <Form.Item>
                  <CustomButton
                    btnType="submit"
                    btnName="Next Step"
                    onClickFunc={moveNext}
                  />
                  {/* <Button htmlType="submit">Next Step</Button> */}
                </Form.Item>
              </div>
            )}
          </div>
        </Form>
      </div>
    </div>
  );
};

export default ContractForm1;
