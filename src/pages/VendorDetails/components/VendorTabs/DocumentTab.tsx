import React, { useCallback, useEffect, useState } from "react";
import TableWidget from "../../../../components/shared-components/TableWidget";
import { Link, useParams } from "react-router-dom";
import { Button, Flex } from "antd";
import { AiOutlineFileText } from "react-icons/ai";
import { useAppDispatch } from "../../../../utils/ReduxUtils";
import DocumentService from "../../../../services/DocumentService";
import { useSelector } from "react-redux";
import { setLoading } from "../../../../redux/slices/LoadingSlice";
import { ColumnType } from "antd/es/table";
import DateUtils from "../../../../utils/DateUtils";
import { FaArrowAltCircleDown } from "react-icons/fa";
import { handleSearch } from "../../../../utils/FilterUtils";

interface DocumentData {
  id: number;
  name: string;
  uploaded_on: string;
  uploaded_by: string;
}
interface DocumentColumn {
  title: string;
  dataIndex?: keyof DocumentData;
  className?: string;
  // Add 'fixed' and 'align' properties if needed
  render?: (record: DocumentData) => React.ReactNode;
}

interface CoiProps {
  name: string;
}

const DocumentTab: React.FC<CoiProps> = ({ name }) => {
  const dispatch = useAppDispatch();
  const params = useParams();
  const loading = useSelector((state: any) => state.loading.loading);
  const [documents, setDocuments] = useState<{}[] | undefined>([]);
  const [filteredData, setFilteredData] = useState<{}[]>([]);
  const [selectedSelectedColumns, setSelectedSearchColumns] = useState<{}[]>([]);
console.log(selectedSelectedColumns,"selectedSelectedColumns")
  const column: ColumnType<{ [key: string]: any }>[] = [
    {
      title: "Name",
      className: "tableCol",
      render: (record) => (
        <b className="referrenceLink">
          <Flex align="center" gap="middle">
            <AiOutlineFileText size={23} /> {record.DisplayName}
          </Flex>
        </b>
      ),
      sorter: (a, b) => a.DisplayName?.localeCompare(b.DisplayName),
    },
    {
      title: "Uploaded On",
      className: "tableCol",
      render: (record) => <>{DateUtils.getDatetime(record?.LastModified)}</>,
      sorter: (a, b) => a.LastModified?.localeCompare(b.LastModified),
    },
    {
      title: "Uploaded By",
      className: "tableCol",
      render: (record) => <>{record?.ModifiedBy}</>,
      sorter: (a, b) => a.ModifiedBy?.localeCompare(b.ModifiedBy),
    },
    {
      title: "",
      className: "tableCol",
      render: (record) => (
        <>
          <a
            target="_blank"
            rel="noreferrer"
            href={`https://stacamparcdevncus.blob.core.windows.net/camp1/${record?.Name}`}
            download={`https://stacamparcdevncus.blob.core.windows.net/camp1/${record?.Name}`}
          >
            <Button title="Download" style={{ border: "none" }}>
              <FaArrowAltCircleDown size={23} style={{ color: "#00549F" }} />
            </Button>
          </a>
        </>
      ),
    },
  ];

  const getDocuments = async () => {
    dispatch(setLoading(true));
    const body = {
      foldername: `vendor-${params.id}`,
    };
    const response = await new DocumentService().getDocuments(body);
    if (response?.status === 200) {
      dispatch(setLoading(false));
      setDocuments(response?.data);
      console.log(response?.data,"scwfreg");

      setSelectedSearchColumns(response?.data?.map((item: any) => ({
        DisplayName: item?.DisplayName,
      
      })))


      
    } else {
      dispatch(setLoading(false));
    }
  };

  const getVendorDocuments = useCallback(() => {
    getDocuments();
  }, [dispatch]);

  useEffect(() => {
    getVendorDocuments();
  }, []);

  useEffect(() => {
    setFilteredData(documents ? documents : []);
  }, [documents]);
  console.log(documents,filteredData,"filter")
  const inputData = useSelector((state: any) => state.InputData.InputData);
  return (
    <div>
      <div className="componentSubHeading">{name}</div>
      <TableWidget
        dataSource={filteredData}
        columns={column}
        searchField={true}
        filterField={false}
        xScroll={1100}
        getRowClassName={false}
        loading={loading}
        // searchPlaceholder="by name"
        searchHandleFunc={(values) =>
          
          handleSearch(values, setFilteredData, documents,dispatch)
        }
        
      />
    </div>
  );
};

export default DocumentTab;
