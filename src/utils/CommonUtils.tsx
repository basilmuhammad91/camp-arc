export  const activeInactiveOption = [
    { id: 1, name: "Active", value: true },
    { id: 2, name: "Inactive", value: false },
  ]; 

export const yesNoOption = [
    { id: 1, name: "Yes", value: true },
    { id: 2, name: "No", value: false },
  ];

export const notAvailable =(value: any)=>{
  const newValue = value ? value : "Not Available";
  return newValue;
}

export const getRandomColor = () => {
  const letters = '0123456789ABCDEF';
  let color = '#';
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
};

export const chipFilterArray = [
  "All",
  "Requested",
  "Prepared",
  "Reviewed",
  "Executed",
];

export const dateFormat = "MM/DD/YYYY";