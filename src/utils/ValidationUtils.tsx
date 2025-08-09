export const createVendorFormRules = {
  name: [
    {
      required: true,
      message: "Enter Vendor Name",
    },
    // {
    //   pattern:new RegExp(/^[A-Za-z]+$/),
    //   message: <span style={{fontSize:"0.75rem"}}>(Note: Please enter only letters)</span>,
    //   required: true
    // },
  ],
  city: [
    {
      required: true,
      message: "Enter City",
    },
    {
      pattern:new RegExp(/^[A-Za-z ]+$/),
      message: <span style={{fontSize:"0.75rem"}}>(Note: Please enter only letters)</span>,
    },
  ],
  state: [
    {
      required: true,
      message: "Select State",
    },
  ],
  zipCode: [
    {
      required: true,
      message: "Enter Zip Code",
    },
    {
      pattern: new RegExp(/^[0-9]+$/),
      message: <span style={{fontSize:"0.75rem"}}>(Note: Please enter amount in digits)</span>,
    },
  ],
  contactPerson: [
    {
      required: true,
      message: "Enter Contact Person",
    },
  ],
  contactNo: [
    {
      required: true,
      message: "Enter Contact Number",
    },
  ],
  isActive: [
    {
      required: true,
      message: "Select Status",
    },
  ],
  w9onFile: [
    {
      required: true,
      message: "W9onFile Is Required ",
    },
  ],
  streetAddress: [
    {
      required: true,
      message: "Enter Street Address ",
    },
  ],
};

export const contractTypeFormRules = {
  title: [
    {
      required: true,
      message: "Contract Name Is Required ",
    },
    {
      pattern: /^[a-zA-Z\d\s]+$/,
      message: <span style={{fontSize:"0.75rem"}}>(Note: Please enter only letters)</span>,
    },
  ],
  isActive: [
    {
      required: true,
      message: "Required",
    },
  ],
};

export const addContractFormRules = {
  entityID: [
    {
      required: true,
      message: "Select Entity",
    },
  ],
  entityName: [
    {
      required: true,
      message: "Enter Entity Name",
    },
  ],
  vendorID: [
    {
      required: true,
      message: "Select Vendor",
    },
  ],
  contractTypeID: [
    {
      required: true,
      message: "Select Contract Type",
    },
  ],
  regionID: [
    {
      required: true,
      message: "Select Region",
    },
  ],
  marketID: [
    {
      required: true,
      message: "Select Market",
    },
  ],
  contractAmount: [
    {
      required: true,
      message: "Enter Amount",
    },
    {
      pattern: new RegExp(/^[0-9]+$/),
      message: "Please enter amount in digits",
    },
  ],
};

export const editVendorDetailRules = {
  name: [
    {
      required: true,
      message: "Enter Vendor Name",
    },
  ],
  legalName: [
    {
      required: true,
      message: "Enter Legal Name",
    },
  ],
  isActive: [
    {
      required: true,
      message: "Select Status",
    },
  ],
  city: [
    {
      required: true,
      message: "Enter City Name",
    },
  ],
  streetAddress: [
    {
      required: true,
      message: "Enter Street Address",
    },
  ],
  state: [
    {
      required: true,
      message: "Enter State",
    },
  ],
  zipCode: [
    {
      required: true,
      message: "Enter Zip Code",
    },
    {
      pattern: new RegExp(/^[0-9]+$/),
      message: "Please enter amount in digits",
    },
  ],
  w9onFile: [
    {
      required: true,
      message: "Select File Status",
    },
  ],
  contactPerson: [
    {
      required: true,
      message: "Enter Name",
    },
  ],
  contactPersonEmail: [
    {
      required: true,
      message: "Enter Email",
    },
  ],
  contactNo: [
    {
      required: true,
      message: "Enter Contact Number",
    },
  ],
  projectLead: [
    {
      required: true,
      message: "Enter Lead Name",
    },
  ],
  projectLeadEmail: [
    {
      required: true,
      message: "Enter Lead Email",
    },
  ],
};

export const createUpdateCOIRules = {
  onFile: [
    {
      required: true,
      message: "Required Field",
    },
  ],
  requiredCoverage: [
    {
      required: true,
      message: "Required Field",
    },
  ],
  additionalInsured: [
    {
      required: true,
      message: "Required Field",
    },
  ],
  gcArchitect: [
    {
      required: true,
      message: "Required Field",
    },
  ],
  automobileLiability: [
    {
      required: true,
      message: "Required Field",
    },
  ],
  pollution: [
    {
      required: true,
      message: "Required Field",
    },
  ],
  excessLiability: [
    {
      required: true,
      message: "Required Field",
    },
  ],
  generalLiability: [
    {
      required: true,
      message: "Required Field",
    },
  ],
  professionalLiability: [
    {
      required: true,
      message: "Required Field",
    },
  ],
  projectCompletionDate: [
    {
      required: true,
      message: "Required Field",
    },
  ],
  workersComp: [
    {
      required: true,
      message: "Required Field",
    },
  ],
};

export const userFormRules = {
  firstName: [
    {
      required: true,
      message: "Enter First Name",
    },
  ],
  lastName: [
    {
      required: true,
      message: "Enter Last Name",
    },
  ],
  email: [
    {
      required: true,
      message: "Enter Email",
    },
    {
      pattern: new RegExp(/^[\w-]+(\.[\w-]+)*@([\w-]+\.)+[a-zA-Z]{2,7}$/),
      message: "Please enter a valid email address",
    }    
  ],
  userRights: [
    {
      required: true,
      message: "Select the permission",
    },
  ],
};

export const signInRules = {
  email: [
    {
      required: true,
      message: "Enter email",
    },
    {
      pattern: new RegExp(/^[\w-]+(\.[\w-]+)*@([\w-]+\.)+[a-zA-Z]{2,7}$/),
      message: "Please enter a valid email address",
    }    
  ],
  password: [
    {
      required: true,
      message: "Enter Password",
    },
  ],
};

export const signUpRules = {
  firstName: [
    {
      required: true,
      message: "Enter First Name",
    },
  ],
  lastName: [
    {
      required: true,
      message: "Enter Last Name",
    },
  ],
  organization: [
    {
      required: true,
      message: "Enter Organization Name",
    },
  ],
  email: [
    // {
    //   required: true,
    //   message: "Enter email",
    // },
    // {
    //   pattern: new RegExp(/^[\w-]+(\.[\w-]+)*@([\w-]+\.)+[a-zA-Z]{2,7}$/),
    //   message: "Please enter a valid email address",
    // }    
  ],
  password: [
    {
      required: true,
      message: "Enter Password",
    },
  ],
};

export const regionRules = {
  title: [
    {
      required: true,
      message: "Enter Region Name",
    },
    {
      pattern: /^[a-zA-Z\d\s]+$/,
      message: <span style={{fontSize:"0.75rem"}}>(Note: Please enter only letters)</span>,
    },
  ],
};
export const marketRules = {
  title: [
    {
      required: true,
      message: "Enter Market Name",
    },
    {
      pattern: /^[a-zA-Z\d\s]+$/,
      message: <span style={{fontSize:"0.75rem"}}>(Note: Please enter only letters)</span>,
    },
  ],
};



export const AddEntityRules={
  Entityid : [
    {
      required: true,
      message: "Enter Entity Id",
    },
  ],
  EntityName : [
    {
      required: true,
      message: "Enter Entity Name",
    },
  ],
  RegionName : [
    {
      required: true,
      message: "Enter Region Name",
    },
  ],
  MarketName : [
    {
      required: true,
      message: "Enter Market Name",
    },
    
  ],
  Status: [
    {
      required: true,
      message: "Select Status",
    },
    
  ]
 

}


export const EntityRules={
  Preparer:[
    {
      required: true,
      message: "Select Perparer",
    }
  ],
  Reviewer:[
    {
      required: true,
      message: "Select Reviewer",
    }
  ],
  Executer:[
    {
      required: true,
      message: "Select Executer",
    }
  ]
}
export const threadFormRules = {
  receipentsID: [
    {
      required: true,
      message: "Select Recipient",
    },
  ],
  Title: [
    {
      required: true,
      message: "Enter Subject",
    },
  ],
  description: [
    {
      required: true,
      message: "Enter Short Description",
    },
  ],
};
