import React, { useState } from "react";
import TableWidget from "../../../../components/shared-components/TableWidget";
import CustomButton from "../../../../components/shared-components/CustomButton";
import { FaRegEye } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import {
  setOpenConfirmModal,
  setOpenCreateCOIModal,
  setOpenDeleteModal,
  setOpenEditCOIModal,
  setOpenModal,
} from "../../../../redux/slices/ModalSlice";
import ViewVendorDetailModal from "../ViewVendorDetailModal/ViewVendorDetailModal";
import DateUtils from "../../../../utils/DateUtils";
import { FaRegEdit } from "react-icons/fa";
import { Flex, Space } from "antd";
import EditCOIModal from "../COIModals/EditCOIModal";
import { setVendorCOIRecord } from "../../../../redux/slices/VenodrSlice";
import { PlusOutlined } from "@ant-design/icons";
import { useAppDispatch } from "../../../../utils/ReduxUtils";
import CreateCOIModal from "../COIModals/CreateCOIModal";
import { notAvailable } from "../../../../utils/CommonUtils";
import { ColumnType } from "antd/es/table";
import { MdDeleteOutline } from "react-icons/md";
import { deleteContractById } from "../../../../redux/actions/VendorActions";
import { useParams } from "react-router-dom";
import ConfirmModal from "../../../../components/ConfirmModal";
import DeleteModal from "../../../../components/DeleteModal";
import { setLoading } from "../../../../redux/slices/LoadingSlice";
import PermissionWrapper from "../../../../auth/PermissionWrapper";

export interface VendorCOIObjectType {
  onFile: boolean;
  additionalInsured: boolean;
  requiredCoverage: boolean;
  generalLiability: string;
  professionalLiability: string;
  automobileLiability: string;
  workersComp: string;
  excessLiability: string;
  pollution: string;
  gcArchitect: string;
  projectCompletionDate: string;
  createdBy: string;
  created: string;
  modified: string;
  modifiedBy: string;
  RBAC_Users: any;
  FullName: string;
  RBAC_Users1: any;
}

interface CoiProps {
  name: string;
}

const COITab: React.FC<CoiProps> = ({ name }) => {
  const dispatch = useAppDispatch();
  const [DeleteRecord, setDeleteRecord] = React.useState<{}>({});
  const vendorCOIs = useSelector((state: any) => state.vendor.vendorCOIs);
  const params = useParams();

  const onClickView = (record: any) => {
    dispatch(setOpenModal(true));
    dispatch(setVendorCOIRecord(record));
  };
  const onClickEdit = (record: any) => {
    dispatch(setOpenEditCOIModal(true));
    console.log(record, "coiTab");
    dispatch(setVendorCOIRecord(record));
  };
  // const onClickDelete =(record: any)=>{
  //   const vendorId = params.id ?? 'defaultVendorId';
  //   console.log(vendorId,"vendorId")
  // dispatch(deleteContractById({ contractId: record.id, vendorId }));

  // }
  const onClickDelete = (record: any) => {
    dispatch(setOpenConfirmModal(true));
    setDeleteRecord(record);
  };
  const deleteRecord = () => {
    if ("id" in DeleteRecord) {
      dispatch(setLoading(true));
      const vendorId = params.id ?? "defaultVendorId";
      const contractId = DeleteRecord?.id as number;
      console.log(vendorId, "vendorId");
      dispatch(deleteContractById({ contractId, vendorId }));
    }
    dispatch(setOpenConfirmModal(false));
    dispatch(setLoading(false));
    dispatch(setOpenDeleteModal(true));
  };

  const onClickOpenCOIModal = () => {
    dispatch(setOpenCreateCOIModal(true));
  };
  const coiColumn: ColumnType<{ [key: string]: any }>[] = [
    {
      title: "On File",
      className: "tabCol",
      render: (record) => <>{record.onFile ? "Yes" : "No"}</>,
    },
    {
      title: "Additional Insured",
      className: "tabCol",
      render: (record) => <>{record.additionalInsured ? "Yes" : "No"}</>,
    },
    {
      title: "Required Coverage",
      className: "tabCol",
      render: (record) => <>{record.requiredCoverage ? "Yes" : "No"}</>,
    },
    {
      title: "Created",
      className: "tabCol",
      render: (record) => (
        <>
          <span>{notAvailable(record?.RBAC_Users?.FullName)}</span>
          <br />
          <span>{notAvailable(DateUtils.getDate(record.created))}</span>
        </>
      ),
    },
    {
      title: "Modified",
      className: "tabCol",
      render: (record) => (
        <>
          <span>{notAvailable(record?.RBAC_Users1?.FullName)}</span>
          <br />
          <span>{notAvailable(DateUtils.getDate(record.modified))}</span>
        </>
      ),
    },
    {
      title: "View Details",
      render: (record) => (
        <Space>
          <CustomButton
            icon={<FaRegEye />}
            size="small"
            outlineBtn={true}
            onClickFunc={() => onClickView(record)}
            buttonTip="View"
          />
          <PermissionWrapper Scode="mven_01" rightsName="Edit">
            <CustomButton
              icon={<FaRegEdit />}
              size="small"
              outlineBtn={true}
              onClickFunc={() => onClickEdit(record)}
              buttonTip="Edit"
            />
          </PermissionWrapper>
          <PermissionWrapper Scode="mven_01" rightsName="Delete">
            <CustomButton
              icon={<MdDeleteOutline />}
              size="small"
              outlineBtn={true}
              onClickFunc={() => onClickDelete(record)}
              buttonTip="Delete"
            />
          </PermissionWrapper>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <ConfirmModal
        status="info"
        btnName="Yes"
        title="Are you sure you want to delete record?"
        onClickFun={deleteRecord}
      />
      <DeleteModal status="success" title="Record Deleted Successfully" />
      <ViewVendorDetailModal />

      <EditCOIModal />
      <CreateCOIModal />

      <Flex justify="space-between" wrap="wrap" align="center" gap="small">
        <div className="componentSubHeading">{name}</div>
        <PermissionWrapper Scode="mven_01" rightsName="Add">
          <CustomButton
            icon={<PlusOutlined />}
            btnName="Create COI"
            onClickFunc={onClickOpenCOIModal}
          />
        </PermissionWrapper>
      </Flex>
      <TableWidget
        dataSource={vendorCOIs}
        columns={coiColumn}
        searchField={false}
        filterField={false}
        xScroll={900}
        getRowClassName={false}
      />
    </div>
  );
};

export default COITab;
