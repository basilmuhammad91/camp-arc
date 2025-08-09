import React, { useState } from "react";
import { Select } from "antd";
import InputMask from "react-input-mask";

interface CountryPhoneCodes {
  [code: string]: string;
}

interface CountryPhoneMasks {
  [code: string]: string;
}

const countryPhoneCodes: CountryPhoneCodes = {
  "+1": "USA (United States)",
  "+44": "UK (United Kingdom)",
  "+91": "India",
  // Add more country codes as needed
};

const countryPhoneMasks: CountryPhoneMasks = {
  "+1": "+1(999) 999-9999",
  "+44": "+44 99 9999 9999",
  "+91": "+91 99999 99999",
  // Add more country masks as needed
};

const PhoneInputWidget = () => {
  const [selectedCountryCode, setSelectedCountryCode] = useState<string>(
    Object.keys(countryPhoneCodes)[0]
  );
  const [number, setNumber] = useState<any>();
    const handleCountryCodeChange = (values:any) => {
      const newCountryCode = values;
      setSelectedCountryCode(newCountryCode);
  };

  const handleCountryNumber = (event: any) => {
    const newNumber = event.target.value;
    setNumber(newNumber);
    // console.debug("number===", newNumber);
  };

  //   console.debug("code===", selectedCountryCode, number);

  return (
    <>
      <Select id="countryCode" value={selectedCountryCode} onChange={handleCountryCodeChange}>
        {Object.entries(countryPhoneCodes).map(([code, label]) => (
          <option key={code} value={code}>
            {label}
          </option>
        ))}
      </Select>
       <InputMask
        id="phone"
        mask={countryPhoneMasks[selectedCountryCode]}
        placeholder={countryPhoneMasks[selectedCountryCode]}
        className="ant-input css-dev-only-do-not-override-2i2tap"
        onChange={handleCountryNumber}
      />
    </>
  );
};

export default PhoneInputWidget;
