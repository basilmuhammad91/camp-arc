import React, { ReactNode } from "react";

interface PageHeaderProps {
  pageHeading: string;
  children?: ReactNode;
}

const PageHeader: React.FC<PageHeaderProps> = ({ pageHeading, children }) => {
  return (
    <div className="centerSpaceBetween">
      <span className="componentHeading">{pageHeading}</span>
      {children}
    </div>
  );
};

export default PageHeader;
