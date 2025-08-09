import { DatePicker, Form } from "antd";
import { Rule } from "antd/es/form";
import React, { useState } from "react";
import DateUtils from "../../../utils/DateUtils";

interface DateFieldProps{
    name: string;
    label?:string;
    dateFormat?: any;
    validationRules?:Rule[]
}
const DateFieldWidget: React.FC<DateFieldProps> = ({name, label, validationRules}) => {
const dateFormat = "MM/DD/YYYY";
  return (
    <Form.Item
      name={name}
      label={<div style={{ fontWeight: "600" }}>{label}</div>}
      rules={validationRules}
    >
      <DatePicker style={{ width: "100%" }} format={dateFormat}/>
    </Form.Item>
  );
};

export default DateFieldWidget;
