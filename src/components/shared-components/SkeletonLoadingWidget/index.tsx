import { Skeleton } from "antd";
import { SizeType } from "antd/es/config-provider/SizeContext";
import { AvatarProps } from "antd/es/skeleton/Avatar";
import React from "react";
interface ComponentsProps {
  avatar?: boolean;
  button?: boolean;
  title?: boolean;
  paragraph?: boolean;
}

interface SkeletonLoadingProps {
  component: ComponentsProps;
  avatarShape?: AvatarProps;
  size?: AvatarProps;
  active?: boolean;
}

const SkeletonLoadingWidget: React.FC<SkeletonLoadingProps> = ({component, active, size, avatarShape}) => {
  return (
    <div>
    {component.avatar && 
      <Skeleton.Avatar active={active} size={size?.size} shape={avatarShape?.shape} />
    }
    </div>
  );
};

export default SkeletonLoadingWidget;
