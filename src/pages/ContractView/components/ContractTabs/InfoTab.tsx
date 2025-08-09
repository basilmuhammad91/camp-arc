import { Collapse, CollapseProps } from "antd";
import "../../ContractView.css";
import { useSelector } from "react-redux";
import Requested from "../ContractHistories/Requested";
import PrePreapreForm from "../ContractHistories/PrePrepareForm";
import Prepared from "../ContractHistories/Prepared";
import PreReviewForm from "../ContractHistories/PreReviewForm";
import Reviewed from "../ContractHistories/Reviewed";
import PreExecuteForm from "../ContractHistories/PreExecuteForm";
import Executed from "../ContractHistories/Executed";
import { useEffect } from "react";

const InfoTab = () => {
  const singleContractRecord = useSelector(
    (state: any) => state.contract.singleContractRecord
  );

  // ---Requested------
  const requestItem: CollapseProps["items"] = [
    {
      key: "1",
      label: <b className="contractPageText">Requested</b>,
      children: <Requested />,
    },
  ];
  const prePrepareItem: CollapseProps["items"] = [
    {
      key: "1",
      label: <b className="contractPageText">Preparing</b>,
      children: <PrePreapreForm />,
    },
  ];

  // -----Preparated------
  const preparationItem: CollapseProps["items"] = [
    {
      key: "1",
      label: <b className="contractPageText">Prepared</b>,
      children: <Prepared />,
    },
  ];
  const reviewing: CollapseProps["items"] = [
    {
      key: "1",
      label: <b className="contractPageText">Reviewing</b>,
      children: <PreReviewForm />,
    },
  ];

  // -------Reviewed------
  const reviewedItem: CollapseProps["items"] = [
    {
      key: "1",
      label: <b className="contractPageText">Reviewed</b>,
      children: <Reviewed />,
    },
  ];
  const executing: CollapseProps["items"] = [
    {
      key: "1",
      label: <b className="contractPageText">Executing</b>,
      children: <PreExecuteForm />,
    },
  ];

  // --------Executing-----
  const executeItem: CollapseProps["items"] = [
    {
      key: "1",
      label: <b className="contractPageText">Executed</b>,
      children: <Executed />,
    },
  ];

  // useEffect(() => {}, [singleContractRecord]);

  return (
    <div style={{ marginTop: "2rem" }}>
      {singleContractRecord?.contractHistories &&
      singleContractRecord?.contractHistories.length > 0 ? (
        <>
          {singleContractRecord?.contractHistories[0] && (
            <>
              <Collapse
                size="large"
                items={requestItem}
                defaultActiveKey={
                   ["1"] 
                }
              />
              <br />
              {singleContractRecord?.contractHistories[1] ? null : (
                <>
                  <Collapse size="large" items={prePrepareItem}  defaultActiveKey={["1"]}/>
                  <br />
                </>
              )}
            </>
          )}

          {singleContractRecord?.contractHistories[1] && (
            <>
              <Collapse size="large" items={preparationItem}/>
              <br />
              {singleContractRecord?.contractHistories[2] ? null : (
                <>
                  <Collapse size="large" items={reviewing} defaultActiveKey={["1"]}/>
                  <br />
                </>
              )}
            </>
          )}

          {singleContractRecord?.contractHistories[2] && (
            <>
              <Collapse size="large" items={reviewedItem} />
              <br />
              {singleContractRecord?.contractHistories[3] ? null : (
                <>
                  <Collapse size="large" items={executing} defaultActiveKey={["1"]}/>
                  <br />
                </>
              )}
            </>
          )}

          {singleContractRecord?.contractHistories[3] && (
            <>
              <Collapse
                size="large"
                items={executeItem}
                defaultActiveKey={
                  singleContractRecord?.contractHistories.length === 4 ? ["1"] : ""
                }
              />
            </>
          )}
        </>
      ) : null}
    </div>
  );
};

export default InfoTab;
