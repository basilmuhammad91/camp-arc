export enum contractStatusEnum{
    Requested = 2,
    Prepared = 1,
    Reviewed = 3,
    Executed = 4
}


export const statusColors = (status: boolean): string => {
  if (status === true) {
    return "#D7FFE0";
  } else if (status === false) {
    return "#FFD7D7";
  } else {
    return "yellow";
  }
};

export const statusDotColors = (status: boolean): string => {
  if (status === true) {
    return "#6ED885";
  } else if (status === false) {
    return "#DC5F5F";
  } else {
    return "yellow";
  }
};

export const contractStatusColors = (status: number): string => {
  if (status === contractStatusEnum.Requested) { //Requested
    return "rgb(255,201,2)";
  }
  if (status === contractStatusEnum.Prepared) { //Prepared
    return "#d2aaf1";
  }
  if (status === contractStatusEnum.Reviewed) { //Reviewed
    return "#92d2ff";
  }
  if (status === contractStatusEnum.Executed) { //Executed
    return "#72df8a";
  }
  return "white";
};

export const contractStatusDotColors = (status: number): string => {
  if (status === contractStatusEnum.Requested) {
    return "#CD6B38";
  }
  if (status === contractStatusEnum.Prepared) {
    return "HSL(282, 54%, 67%)";
  }
  if (status === contractStatusEnum.Reviewed) {
    return "#4080b0";
  }
  if (status === contractStatusEnum.Executed) {
    return "#3ED05E";
  }
  return "black"; // Default color (black) or any other suitable value.
};

export const progressBarStatus = (status: number): number =>{
    if (status === contractStatusEnum.Requested) {
        return 0.25;
      }
      if (status === contractStatusEnum.Prepared) {
        return 0.50;
      }
      if (status === contractStatusEnum.Reviewed) {
        return 0.75;
      }
      if (status === contractStatusEnum.Executed) {
        return 100;
      }
      return 0;
}

export const progressBarColor = (status: number): string =>{
  if (status === contractStatusEnum.Requested) { //Requested
    return "rgb(255,201,2)";
  }
  if (status === contractStatusEnum.Prepared) { //Prepared
    return "#d2aaf1";
  }
  if (status === contractStatusEnum.Reviewed) { //Reviewed
    return "#92d2ff";
  }
  if (status === contractStatusEnum.Executed) { //Executed
    return "#72df8a";
  }
      return "";
}