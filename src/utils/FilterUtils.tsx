import { setInputData } from "../redux/slices/SearchFilterSlice";
import { Dispatch } from "redux";

export const handleSearch = (
  values: any,
  setState: any,
  arrayObjet: any,
  dispatchAction: any,
  searchItemArray?: string[] | undefined
) => {
  const searchInput = values.target.value.toLowerCase();

  dispatchAction(setInputData(searchInput));
  console.log(searchInput, "searchInput");
  const newFilter = arrayObjet.filter((value: any) => {
    if (searchInput === "") {
      return true; // If search input is empty, include all items
    }

    if (searchItemArray && searchItemArray.length >= 1) {
      // If specific keys are provided for search
      return searchItemArray.some((key) => {
        const propertyValue = value[key]?.toString().toLowerCase();
        return propertyValue?.includes(searchInput);
      });
    } else {
      // If no specific keys are provided, search in all keys
      return Object.keys(value).some((key) => {
            const propertyValue = value[key]?.toString().toLowerCase();
            return propertyValue?.includes(searchInput);
      });
    }
  });

  setState(searchInput === "" ? arrayObjet : newFilter);
};

// interface HandleSearchFunction {
//   (
//     values: any,
//     setState: any,
//     arrayObjet: any[],
//     dispatchAction: Dispatch<any>,
//     ignoredKeys?: string[] // Array of keys to be ignored in search
//   ): void;
// }

// export const handleSearch: HandleSearchFunction = (
//   values,
//   setState,
//   arrayObjet,
//   dispatchAction,
//   ignoredKeys
// ) => {
//   const searchInput = values.target.value.toLowerCase();

//   dispatchAction(setInputData(searchInput));
//   console.log(searchInput, "searchInput");
//   const newFilter = arrayObjet.filter((value: any) => {
//     if (searchInput === "") {
//       return true; // If search input is empty, include all items
//     }

//     if (ignoredKeys && ignoredKeys.length >= 1) {
//       // If keys are provided to be ignored
//       return Object.keys(value).every((key) => {
//         if (ignoredKeys.includes(key)) {
//           return true; // Ignore this key in search
//         }
//         const propertyValue = value[key]?.toString().toLowerCase();
//         return propertyValue?.includes(searchInput);
//       });
//     } else {
//       // If no keys are provided to be ignored, search in all keys
//       return Object.keys(value).some((key) => {
//         const propertyValue = value[key]?.toString().toLowerCase();
//         return propertyValue?.includes(searchInput);
//       });
//     }
//   });

//   setState(searchInput === "" ? arrayObjet : newFilter);
// };
