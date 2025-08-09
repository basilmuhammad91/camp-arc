import React from 'react';
import { Descriptions } from 'antd';
import type { DescriptionsProps } from 'antd';
import { useSelector } from 'react-redux';


const ContractTypeFields: React.FC = () => {
    const singleContractRecord = useSelector(
        (state: any) => state.contract.singleContractRecord
      );
      const items: DescriptionsProps['items'] = singleContractRecord?.contractFields_Details?.
      map((record: any) => ({
        label: (
          <span style={{ fontWeight: 600 }}>
            {record.contractType_Fields.fieldName}
          </span> 
        ),
        children: record.value,
      }));
  
   return (

 <Descriptions
    title="Contract Type Fields"
    bordered
    column={{ xs: 1, sm: 1, md: 2, lg: 2, xl: 2, xxl: 2 }}
    items={items}
  />
);
    }
export default ContractTypeFields;