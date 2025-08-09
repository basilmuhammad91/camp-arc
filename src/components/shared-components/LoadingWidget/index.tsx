import React from "react";
import "./LoadingWidget.css";
import ReactLoading from "react-loading";
import { Flex } from "antd";
// import campLogo from "../../../assets/images/BmrCamp.svg";
const LoadingWidget = () => {
  return (
    <div className="loadingMainDiv">
      <Flex vertical={true} gap={"small"}>
        {/* <div className="naviLogoMob">
            <img src={campLogo} alt="CAMP_Logo" height="100%" width="100%" />
        </div> */}
        <ReactLoading
          type={"bars"}
          color={"#13294B"}
          height={200}
          width={200}
        />
      </Flex>
    </div>
  );
};

export default LoadingWidget;
