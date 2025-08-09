import React from 'react'
import { Menu } from 'antd';
import { Link } from 'react-router-dom';
import { useAppDispatch } from '../../../../utils/ReduxUtils';
import { setNavDrawerOpen } from '../../../../redux/slices/DrawerSlice';
import { setSingleListData } from '../../../../redux/slices/BreadCrumbSlice';

interface DrawerMenuProps {
  menuItems: any
}
const DrawerMenu: React.FC<DrawerMenuProps> = ({ menuItems }) => {
  const { SubMenu } = Menu;
  const [clickedPaths, setClickedPaths] = React.useState<Array<{ path: string, label: string }>>([]);
  const dispatch = useAppDispatch();
  React.useEffect(() => {
    dispatch(
      setSingleListData(clickedPaths)

    );
  }, [clickedPaths])
  const renderSubMenu = (categories: any) => {

    return categories.Categories.map((category: any) => {



      if (category.Categories && category.Categories.length > 0) {

        return (
          <SubMenu key={category.id} title={category.label}>
            {renderSubMenu(category.Categories)}
          </SubMenu>
        );
      }

      const data = (category: any) => {
        dispatch(setNavDrawerOpen(false))
        const clickedIndexByPath = clickedPaths.findIndex((path) => path.path === category.target);
        if (clickedIndexByPath !== -1) {
          setClickedPaths((prevPaths: any) => prevPaths.slice(0, clickedIndexByPath + 1));
        }
        else {


          setClickedPaths([{ path: '/', label: 'Dashboard' }, { path: category.target, label: category.label }])

        }

      }


      return (
        <Menu.Item key={category.id}>
          <Link to={category.target} onClick={() => data(category)}>{category.label}</Link>
        </Menu.Item>
      );
    });



  };

  return (
    <Menu mode="inline" >
      {menuItems.map((menuItem: any) => (
        <SubMenu key={menuItem.id} title={menuItem.name}>
          {renderSubMenu(menuItem)}
        </SubMenu>
      ))}
    </Menu>
  );
}

export default DrawerMenu