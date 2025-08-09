import React from 'react';
import { Breadcrumb as AntBreadcrumb } from 'antd';
import { Link } from 'react-router-dom';
import { useAppDispatch } from "../../utils/ReduxUtils";
import { useSelector } from "react-redux";
import { setSingleListData } from '../../redux/slices/BreadCrumbSlice'

interface BreadcrumbProps {
  breadcrumbs: { path: string; label: string }[];
}

const Breadcrumb: React.FC<BreadcrumbProps> = ({ breadcrumbs }) => {
  const dispatch = useAppDispatch();
  const trackingSingleData = useSelector(
    (state: any) => state.BreadCrumb.singleListData
  );

  const onBreadcrumbClick = (clickedPath: string, clickedLabel: string) => {
    const clickedIndex = trackingSingleData.findIndex((item: any) => item.path === clickedPath);

    if (clickedIndex !== -1) {
      const updatedData = trackingSingleData.slice(0, clickedIndex + 1);
      dispatch(setSingleListData(updatedData));
    } else {
      console.log('path does not match');
    }
  };

  return (
    <AntBreadcrumb style={{marginBottom:"1rem"}}>
      {breadcrumbs?.map((breadcrumb, index) => (
        <AntBreadcrumb.Item key={index}>
         
          {breadcrumb.path ? (
            <Link to={breadcrumb.path} onClick={() => onBreadcrumbClick(breadcrumb.path, breadcrumb.label)}>
              {breadcrumb.label}
            </Link>
          ) : (
            breadcrumb.label
          )}
        </AntBreadcrumb.Item>
      ))}
    </AntBreadcrumb>
  );
};

export default Breadcrumb;

