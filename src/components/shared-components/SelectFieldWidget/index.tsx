import { Form, Select } from "antd";
import { Rule } from "antd/es/form";
import React from "react";

interface SelectFieldProps{
    label: string;
    validationRules?: Rule[]; 
    name: string;
    arrayOfObject: {}[];
    placeholder: string;

}
const SelectFieldWidget: React.FC<SelectFieldProps> = ({label, validationRules, name, arrayOfObject, placeholder}) => {
  const { Option } = Select;
  return (
    <div>
      <Form.Item
        label={
          <div style={{ fontWeight: "600" }}>{label}</div>
        }
        name={name}
        rules={validationRules}
      >
        {/* <Select
          style={{ width: "100%" }}
          showSearch
          optionFilterProp="children"
          placeholder={"Select employee"}
          filterOption={(input, option) =>
            option?.children
              ?.toLowerCase()
              .toUpperCase()
              .includes(input.toLowerCase().toUpperCase())
          }
          loading={loading}
          onClick={() => fetchFamilyMember()}
          onChange={onChangeSelectedEmployee}
        >
          {employee &&
            employee.map((item) => (
              <Option value={item.id} key={item.id} dataObject={item}>
                {item.full_name}
              </Option>
            ))}
        </Select> */}
        <Select placeholder={placeholder} style={{ width: "100%" }}>
          {arrayOfObject &&
            arrayOfObject.map((item: any) => (
              <Option value={item.value} key={item.id}>
                {item.name}
              </Option>
            ))}
        </Select>
      </Form.Item>
    </div>
  );
};

export default SelectFieldWidget;
