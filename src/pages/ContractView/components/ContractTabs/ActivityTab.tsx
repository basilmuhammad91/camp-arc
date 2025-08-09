import React, { useState } from "react";
import { Avatar, Col, Divider, Row, Space,Steps  } from "antd";
import "../../ContractView.css";
import { useSelector } from "react-redux";
import type { RadioChangeEvent } from 'antd';
import {Timeline } from 'antd';
import DateUtils from "../../../../utils/DateUtils";

const ActivityTab = () => {
  let data = [];
  const singleContractRecord = useSelector(
    (state: any) => state.contract.singleContractRecord
  );
  if (singleContractRecord && singleContractRecord.contractHistories) {
    data = singleContractRecord.contractHistories.map((item: any) => ({
      name: item?.RBAC_Users?.FullName,
      status: item?.status?.title,
      status_id: item?.status?.id,
      created_by: item?.created,
    }));
  }
  // const items = data.map((item: any) => ({
  //   label: item.name,
  //   children: (
  //     <div className="timeline-space">
  //       <div className="status">{item.status}</div>
  //       <p>{DateUtils.getDate(item.created_by)}</p>
  //     </div>
  //   )
  // }));
  
  const items = [
    {
      label: 'Areesha',
      children: (
        <div className="timeline-space">
          <div className="status">Requested</div>
          <p>(2015-09-01)</p>
          
        </div>)
    },
    {
      label: 'Areesha',
      children: (
        <div className="timeline-space">
          <div className="status">Prepared</div>
          <p>(2015-09-01)</p>
          
        </div>)
    },
    {
      label: 'Areesha',
      children: (
        <div className="timeline-space">
          <div className="status">Reviewed</div>
          <p>(2015-09-01)</p>
          
        </div>)
    },
    {
      label: 'Areesha',
      children: (
        <div className="timeline-space">
          <div className="status">Executed</div>
          <p>(2015-09-01)</p>
          
        </div>)
    },
  ]
  return (
    <div style={{marginTop:"3rem"}}>
     
     
      <Timeline
       mode={"left"}
        items={items}
      />
    
    </div>
  );
};

export default ActivityTab;
