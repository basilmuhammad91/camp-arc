import { Form, Input } from "antd";
import { SizeType } from "antd/es/config-provider/SizeContext";
import { FormItemProps, Rule } from "antd/es/form";
import { FormItemInputProps } from "antd/es/form/FormItemInput";
import React from "react";
interface OnChangeHandler {
  (event: React.ChangeEvent<HTMLInputElement>): void;
}
interface InputFieldProps{
    name: string;
    label?: string;
    placeholder?: string;
    validationRules?: Rule[] | undefined;
    prefix?: string | React.ReactNode;
    suffix?: string | React.ReactNode;
    size?: SizeType;
    customStyle?: {};
    passwordField?:boolean;
    textAreaField?:boolean;
    fieldRows?: number;
    border?: boolean;
    maxLength?: number;
    showTextAreaCount?:boolean;
    disabled?:boolean;
    onChange?: OnChangeHandler;
}

const InputFieldWidget: React.FC<InputFieldProps> = ({name, label, placeholder, validationRules, prefix, suffix, size, customStyle, passwordField = false, textAreaField = false, fieldRows, border = true, maxLength, showTextAreaCount, disabled, onChange }) => {
  return (
    <Form.Item
      name={name}
      label={label && <div style={{ fontWeight: "600" }}>{label}</div>}
      rules={validationRules}
    >
      {passwordField ? 
      <Input.Password placeholder={placeholder} prefix={prefix} suffix={suffix} size={size} style={customStyle}/>
      : textAreaField ? 
      <Input.TextArea rows={fieldRows} placeholder={placeholder} size={size} style={customStyle} maxLength={maxLength} showCount={showTextAreaCount}/>
      :
      <Input onChange={onChange} disabled={disabled} maxLength={maxLength} placeholder={placeholder} prefix={prefix} suffix={suffix} size={size} style={customStyle} bordered={border}/>
    }
    </Form.Item>
  );
};

export default InputFieldWidget;
