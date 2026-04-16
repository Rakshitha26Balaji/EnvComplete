import SearchIcon from "@mui/icons-material/Search";
import InputBase from "@mui/material/InputBase";
import { alpha, styled } from "@mui/material/styles";
import { Box } from "@mui/system";
import React, { useCallback } from "react";

const Search = styled("div")(({ theme }) => ({
  position: "relative",
  borderRadius: theme.shape.borderRadius,
  backgroundColor: alpha(theme.palette.common.white, 0.15),
  "&:hover": {
    backgroundColor: alpha(theme.palette.common.white, 0.25),
  },
  marginLeft: 0,
  width: "100%",
  [theme.breakpoints.up("sm")]: {
    marginLeft: theme.spacing(1),
    width: "auto",
  },
}));

const SearchIconWrapper = styled("div")(({ theme }) => ({
  padding: theme.spacing(0, 2),
  height: "100%",

  position: "absolute",
  pointerEvents: "none",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: "inherit",
  "& .MuiInputBase-input": {
    padding: theme.spacing(1, 1, 1, 0),
    // vertical padding + font size from searchIcon
    paddingLeft: `calc(1em + ${theme.spacing(4)})`,
    transition: theme.transitions.create("width"),
    width: "100%",
    [theme.breakpoints.up("sm")]: {
      width: "12ch",
      "&:focus": {
        width: "20ch",
      },
    },
  },
}));
export default function CustomSearch(props) {
  // const [Data,setData]=useState([]);
  const [searchedArray, setSearchedArray] = React.useState();
  const [searchString, setSearchString] = React.useState("");

  React.useEffect(() => {
    //console.log("searchString1", searchString.length);
    if (searchString.length <= 0) {
      //console.log("Received Data in Search Comp", props.datajson);
      setSearchedArray(props.datajson);

      props.sendSearchedArray(props.datajson);

      props.rootNode(true);
    } else {
      const searchedObjects = [];
      props.rootNode(false);
      //console.log("searchString in parent", searchString);
      let searchstring=  searchString.trim();
      // Recursive Function is called
     
      searchTree(props.datajson, searchstring, searchedObjects);

      // props.datajson.map((singleHeroObject, index) => {
      //   let allObjectValues = Object.values(singleHeroObject);

      //   allObjectValues.map((onlyval) => {
      //     //console.log("above if", onlyval);
      //     if (Array.isArray(onlyval)) {

      //       onlyval.map((onlyitem) => {
      //         let secondlevel = Object.values(onlyitem);

      //         secondlevel.map((nextitem) => {
      //           if (Array.isArray(nextitem)) {
      //             //console.log("third level", nextitem);

      //             nextitem.map((onlyitem1) => {
      //               let thirdlevel = Object.values(onlyitem1);
      //               thirdlevel.map((item) => {
      //                 if (Array.isArray(item)) {
      //                   //console.log("4th level", item);
      //                   item.map((onlyelement) => {
      //                     let fourthlevel = Object.values(onlyelement);
      //                     fourthlevel.map((element) => {
      //                       if (Array.isArray(element)) {
      //                         //console.log("5th element", element);

      //                         element.map((onlylast) => {
      //                           let fifthlevel = Object.values(onlylast);
      //                           fifthlevel.map((last) => {
      //                             if (Array.isArray(last)) {
      //                               //console.log("6th level", last);
      //                             } else {
      //                               if (
      //                                 last
      //                                   .toLowerCase()
      //                                   .includes(searchString.toLowerCase())
      //                               ) {
      //                                 searchedObjects.push(onlylast);
      //                                 return;
      //                               }
      //                             }
      //                           });
      //                         });
      //                       } else {
      //                         if (
      //                           element
      //                             .toLowerCase()
      //                             .includes(searchString.toLowerCase())
      //                         ) {
      //                           searchedObjects.push(onlyelement);
      //                           return;
      //                         }
      //                       }
      //                     });
      //                   });
      //                 } else {
      //                   if (
      //                     item
      //                       .toLowerCase()
      //                       .includes(searchString.toLowerCase())
      //                   ) {
      //                     searchedObjects.push(onlyitem1);
      //                     return;
      //                   }
      //                 }
      //               });
      //             });
      //           } else {
      //             if (
      //               nextitem.toLowerCase().includes(searchString.toLowerCase())
      //             ) {
      //               searchedObjects.push(onlyitem);
      //               return;
      //             }
      //           }
      //         });
      //       });
      //     } else {
      //       if (onlyval.toLowerCase().includes(searchString.toLowerCase())) {
      //         searchedObjects.push(singleHeroObject);
      //         return;
      //       }
      //     }
      //   });
      // });

      // setSearchedArray(searchedObjects);
      // props.sendSearchedArray(searchedArray);
    }

    // props.sendSearchedArray(searchedArray)
  }, [searchString]);

  function searchTree(datajson, searchString, searchedObjects) {
    //console.log("Search String", searchString);
    datajson.map((singleHeroObject, index) => {
      let allObjectValues = Object.values(singleHeroObject);

      //console.log("allObjectValues", allObjectValues);

      allObjectValues.map((onlyval) => {
        //console.log("above if", onlyval);
        if (Array.isArray(onlyval)) {
          searchTree(onlyval, searchString, searchedObjects);
        } else {
          if (onlyval.toLowerCase().includes(searchString.toLowerCase())) {
              if(!searchedObjects.includes(singleHeroObject)){
                searchedObjects.push(singleHeroObject);
                return;
              }
                
          }
        }
      });
    });
    setSearchedArray(searchedObjects);
    //console.log("searchedObjects", searchedObjects);
    props.sendSearchedArray(searchedObjects);
  }
  const debounce=(func)=>{
    let timer;
    return function(...args){
      const context=this;
      if(timer) clearTimeout(timer)
      timer=setTimeout(()=>{
        timer=null;
        func.apply(context,args)
      },500)
    }
  }

  const optimezedFn=useCallback(debounce(setSearchString),)
  return (
    <>
      <Box sx={{ flexGrow: 2, borderBlock: "2px solid orange"}}>
        <Search style={{ color: "red", borderColor: "yellow" }}>
          <SearchIconWrapper>
            <SearchIcon />
          </SearchIconWrapper>
          
          <StyledInputBase
            maxRows={6}
            placeholder="Search here…."
            inputProps={{ "aria-label": "search" }}
            onChange={(e) => optimezedFn(e.target.value)}
            style={{ color: "red", borderColor: "yellow", width: "100%" }}
            // value={props.data}
          />
          
        </Search>
      </Box>
    </>
  );
}
