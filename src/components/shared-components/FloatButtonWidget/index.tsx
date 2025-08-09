import { FloatButton } from "antd";
import { FloatButtonType } from "antd/es/float-button/interface";
import React, { ReactNode } from "react";

interface FloatButtonProps {
  tooltip: string | React.ReactNode;
  type?: FloatButtonType;
  onClickFunc: () => void;
  icon?: React.ReactNode;
}

const floatStyle = {
    height:"3.5rem",
    width:"3.5rem",
    bottom:"2rem",
    display:"flex",
    alignItem:"center"
};

const FloatButtonWidget: React.FC<FloatButtonProps> = ({
  tooltip,
  type,
  onClickFunc,
  icon,
}) => {
  return (
    <>
      <FloatButton
        type={type}
        icon={icon}
        tooltip={tooltip}
        style={floatStyle}
        // style={{ height: "3.5rem", width: "3.5rem", bottom: "2rem" }}
        onClick={onClickFunc}
      />
    </>
  );
};

export default FloatButtonWidget;
