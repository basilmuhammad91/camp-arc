import React from "react";
import TableWidget from "../../../../components/shared-components/TableWidget";
import { useSelector } from "react-redux";
import { vendorContractsColumn } from "../../utils/VariableCons";
import FilterDrawer from "./components/OpenDrawer/OpenDrawer";
import { setfilterDrawerOpen } from "../../../../redux/slices/FilterDrawerSlice";
import { useDispatch } from "react-redux";
import { useParams } from "react-router-dom";
import GetHelpService from "../../../../services/GetHelpService";
import { setvendorContractsById } from "../../../../redux/slices/VenodrSlice";

interface CoiProps {
  name: string;
}

const ContractsTab: React.FC<CoiProps> = ({ name }) => {

  const dispatch = useDispatch()
  const params = useParams();
  const id=params.id
  const Vendorcontract = useSelector((state: any) => state.vendor.vendorContractsById);
  console.log(Vendorcontract, "areesha")
  const isLoading = useSelector((state: any) => state.vendor.isLoading);

const fetch=async()=>{
  const data = await new GetHelpService().getHelpData("contractByVendorID", {"vendorid":id});
  const fetchedData = data?.data?.value || [];
  dispatch(setvendorContractsById(fetchedData))

}
  React.useEffect(() => {
    dispatch(setfilterDrawerOpen(false))
    fetch();
  }, [])

  return (
    <div>
      <div className="componentSubHeading">{name}</div>
      <FilterDrawer />
      <TableWidget
        dataSource={Vendorcontract}
        columns={vendorContractsColumn}
        searchField={false}
        filterField={true}
        xScroll={1100}
        loading={isLoading}
        getRowClassName={false}
      
      />
    </div>
  );
};

export default ContractsTab;
