import { Flex, Progress, Tag } from "antd";
import COITab from "../components/VendorTabs/COITab";
import ContractsTab from "../components/VendorTabs/ContractsTab";
import DocumentTab from "../components/VendorTabs/DocumentTab";
import VendorTab from "../components/VendorTabs/VendorTab";
import { GoDotFill } from "react-icons/go";
import {
  contractStatusColors,
  contractStatusDotColors,
  progressBarColor,
  progressBarStatus,
} from "../../../utils/StatusUtils";
import { Link } from "react-router-dom";
import { AiOutlineFileText } from "react-icons/ai";
import DateUtils from "../../../utils/DateUtils";
import { notAvailable } from "../../../utils/CommonUtils";
import { ColumnType } from "antd/es/table";

export const tabList = [
  { id: 1, name: "Info", component: <VendorTab /> },
  { id: 2, name: "COI", component: <COITab name="COI" /> },
  { id: 3, name: "Contracts", component: <ContractsTab name="Contracts" /> },
  { id: 4, name: "Document", component: <DocumentTab name="Document" /> },
];

interface MyData {
  id: number;
  entityName: string;
  entityID: number;
  StatusId: number;
  ContractTypeName: string;
  CreatedByName: string;
  Created: any;
  StatusName: string;
}

interface MyColumn {
  title: string;
  dataIndex?: keyof MyData;
  className?: string;
  fixed?: "left" | "right" | boolean;
  render?: (record: MyData) => React.ReactNode;
}

export const vendorContractsColumn:  ColumnType<{ [key: string]: any }>[] = [
  {
    title: "Name",
    className: "tableCol",
    render: (record: any) => (
      <Flex align="center" gap="middle">
        {record?.EntityName}
      </Flex>
    ),
    sorter: (a, b) => a.EntityName.localeCompare(b.EntityName),
  },
  {
    title: "Entity Id",
    className: "tableCol",
    render: (record: any) => (
      <Flex align="center" gap="middle">
        {record.EntityId}
      </Flex>
    ),
    sorter: (a, b) => a.EntityId.localeCompare(b.EntityId),
  },
  {
    title: "Progress",
    className: "tableCol",

    render: (record: MyData) => (
      <>
        <Progress
          percent={progressBarStatus(record?.StatusId) * 100}
          status="active"
          style={{ width: "5rem" }}
          strokeColor={progressBarColor(record?.StatusId)}
        />
      </>
    ),
    sorter: (a, b) => a.StatusId.toString().localeCompare(b.StatusId.toString()),
  },
  {
    title: "Contract Type",
    // dataIndex: "contractType",
    className: "tableCol",
    render: (record: MyData) => (
      <>
        <span>{record.ContractTypeName}</span>
      </>
    ),
    sorter: (a, b) => a.ContractTypeName.localeCompare(b.ContractTypeName),
  },
  {
    title: "Created",
    className: "tableCol",
    render: (record: MyData) => (
      <>
        <span> {notAvailable(record?.CreatedByName)}</span>
        <br></br>
        {DateUtils.getDate(record.Created)}
      </>
    ),
    sorter: (a, b) => a.Created.localeCompare(b.Created),
  },
  {
    title: "Status",
    className: "tableCol fixing",
    render: (record: MyData) => (
      <div>
        <Tag
          color={contractStatusColors(record.StatusId)}
          className="statusTag"
        >
          {/* <GoDotFill color={contractStatusDotColors(record.StatusId)} />{" "} */}
          {record ? record.StatusName : "Not Available"}
        </Tag>
      </div>
    ),
    sorter: (a, b) => a.StatusName.localeCompare(b.StatusName),
  },
];
