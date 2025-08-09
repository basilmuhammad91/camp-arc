
import React from 'react';
import { Select, Form } from 'antd';

interface DataProps {
  EntityFieldName: any;
  placeholderName: any;
  data: any;
  validationRules: any;
  onChange?: (value: string) => void; 
  name:string
}

const SelectFields: React.FC<DataProps> = ({
  EntityFieldName,
  placeholderName,
  data,
  validationRules,
  onChange, 
  name
}) => {


  const onSearch = (value: string) => {
    console.log('search:', value);
  };



  return (
    <>
      <Form.Item
     
        label={<div style={{ fontWeight: '600' }}>{EntityFieldName}</div>}
        rules={validationRules}
        name={name}
      >
        <Select
          showSearch
          placeholder={placeholderName}
          optionFilterProp="children"
          onChange={onChange} 
          onSearch={onSearch}
          style={{ width: '100%' }}
          options={data}
        />
      </Form.Item>
    </>
  );
};

export default SelectFields;
