// import { AiOutlineUser } from "react-icons/ai";
// import { MdInsertChart } from "react-icons/md";
// import { IoNotifications } from "react-icons/io5";
// import { HiMiniTicket } from "react-icons/hi2";
// import { CgFileDocument } from "react-icons/cg";
// import { RxDashboard } from "react-icons/rx";
// import { FaCalendarAlt } from "react-icons/fa";
// import { FiActivity } from "react-icons/fi";
// import { AiTwotoneMail } from "react-icons/ai";

// const menu = {
//   "Admin": [
//     {
//       heading: "MAIN MENU",
//       items: [
//         { name: "Dashboard", link: "/dashboard", icon: RxDashboard },
//         {
//           name: "User Management",
//           icon: MdInsertChart,
//           submenu: [
//             { name: "Roles", link: "/user-management/roles" },
//             { name: "Users", link: "/user-management/users" },
//           ],
//         },
//         { name: "Event Management", link: "/event-management", icon: HiMiniTicket },
//         {
//           name: "Fee Management",
//           icon: FaCalendarAlt,
//           submenu: [
//             { name: "Fee Type", link: "/fee-management/feeType" },
//             { name: "Fee Items", link: "/fee-management/feeItems" },
//           ],
//         },
//         {
//           name: "Approval",
//           icon: FiActivity,
//           submenu: [
//             { name: "Approval Settings", link: "/Approval/approval-settings" },
//             { name: "Approval Workflow", link: "/Approval/approval-workflow" },
//           ],
//         },
//         { name: "Department Management", link: "/department-management", icon: FaCalendarAlt },
//         {
//           name: "Report",
//           icon: FaCalendarAlt,
//           submenu: [
//             { name: "Approval Report", link: "/report/approval-report" },
//             { name: "Student Report", link: "/report/student-report" },
//             { name: "Member Report", link: "/report/member-report" },
//             { name: "Exam Center Report", link: "/report/exam-center-report" },
//             { name: "Induction Report", link: "/report/induction-report" },
//             { name: "E-Membership Card Report", link: "/report/emembership-card-report" },
//             { name: "Birthday Report", link: "/report/birthday-report" },
//           ],
//         },
//         {
//           name: "Exam Setup",
//           icon: CgFileDocument,
//           submenu: [
//             { name: "Exam Diet", link: "/exam-setup/exam-diet" },
//             { name: "Exam Categories", link: "/exam-setup/exam-categories" },
//             // { name: "Exam Subjects", link: "/exam-setup/exam-subjects" },
//             { name: "Exam Centers", link: "/exam-setup/exam-centers" },
//             { name: "Exam Timetable", link: "/exam-setup/exam-timetable" },
//             { name: "Exam Result", link: "/exam-setup/exam-result" },
//           ],
//         },
//       ],
//     },
//     {
//       heading: "OTHER MENU",
//       items: [
//         { name: "Announcement", link: "/Announcement", icon: IoNotifications },
//         { name: "Profile", link: "/profile", icon: AiOutlineUser },
//         { name: "Email", link: "/Email", icon: AiTwotoneMail },
//       ],
//     },
//   ],
// };

// export default menu;


// import { Box, Flex, Image, List, ListIcon, ListItem, Text, } from "@chakra-ui/react";
// import React, { useState } from "react";
// import { NavLink } from "react-router-dom";
// import menu from "./sideBarLinks";
// import { useLocation } from "react-router-dom";
// import { useSelector, useDispatch } from "react-redux";
// import icsanLogo  from "../../Assets/Images/icsan-logo.svg";
// import { IoLogOut } from "react-icons/io5";
// import { removeUser } from "../../redux/slices/authSlice";
// import { useNavigate } from "react-router-dom";
// import { BiCaretDown, BiCaretUp } from "react-icons/bi";

// const Sidebar = () => {
//   const navigate = useNavigate();
//   const dispatch = useDispatch()
//   const [selectedMenu, setSelectedMenu] = useState(null);
//   const { pathname } = useLocation();
//   const [isCollapsed] = useState(false);
//   const userRole = useSelector((state) => state.auth?.user?.role);

//   const handleMenuItemClick = (name) => {
//     if (selectedMenu === name) {
//       setSelectedMenu(null); 
//     } else {
//       setSelectedMenu(name);
//     }
//   };

//   const handleDropdownClick = (name) => {
//     if (selectedMenu === name) {
//       setSelectedMenu(null); 
//     } else {
//       setSelectedMenu(name);
//     }
//   };

//   const signOut = () => {
//     dispatch(removeUser())
//     navigate("/")
//   }

//   return (
//     <Flex as={"nav"} pt={5} direction="column"
//       w={isCollapsed ? "5rem" : "20%"}
//       bgColor={"#FFFFFF"}
//       h="100%"
//       color={"rgba(30, 30, 30, 0.5)"}
//       transition={"all 0.5s ease"}
//       position={"fixed"}
//       align={"center"}
//       left={0}
//       top={0}
//       bottom={0}
//       zIndex={100}
//       display={["none", "none", "none", "flex"]}
      
//     >
//       <Box h="3rem" >
//         <Image src={icsanLogo} alt="NCS Logo" />
//       </Box>
//       <List
//         mt={5}
//         pt={5}
//         pb={10}
//         spacing={5}
//         alignSelf={"stretch"}
//         sx={{
//           "& svg": {
//             width: "1.5rem",
//             height: "1.5rem",
//             "& + span": {
//               display: isCollapsed ? "none" : "inline",
//             },
//           },
//           overflowY: "scroll", 
//           scrollbarWidth: "thin", 
//           "-ms-overflow-style": "none", 
//           "&::-webkit-scrollbar": {
//             width: "6px", 
//           },
//           "&::-webkit-scrollbar-thumb": {
//             backgroundColor: "", 
//             borderRadius: "3px", 
//           },
//           "&::-webkit-scrollbar-track": {
//             backgroundColor: "", 
//           },
//         }}
//         overflowY={"auto"}
//       >
//         {menu[userRole]?.map((section) => (
//           <React.Fragment key={section.heading}>
//             <Text px={5} fontWeight={'400'} fontSize={'12px'} color="rgba(30, 30, 30, 0.5)">{section.heading}</Text>
//             {section.items.map(({ name, link, icon, submenu }) => {
//             return !submenu ? (
//               <ListItem
//                 key={name}
//                 as={NavLink}
//                 to={link}
//                 py={3}
//                 display={"flex"}
//                 justify={"center"}
//                 position="relative"
//                 onClick={() => handleMenuItemClick(name)}
//               >
//                 {({ isActive }) => (
//                   <Flex
//                     alignItems={"center"}
//                     color={selectedMenu === name ? "#D11A2A" : null}
//                     minW={"80%"}
//                     // mx="auto"
//                     gap={3}
//                     px={5}
//                   >
//                     <Box
//                       position={"absolute"}
//                       left={0}
//                       width={"full"}
//                       height={"full"}
//                       zIndex={-1}
//                       // bg={isActive && ""}
//                     />
//                     <ListIcon
//                       // flexShrink={0}
//                       // flexGrow={0}
//                       // flexBasis={"3.5rem"}
//                       as={icon}
//                       m={0}
//                       opacity={isCollapsed && !isActive && 0.5}
//                     />
//                     <Box as={"span"} flexGrow={1}>
//                       {name}
//                     </Box>
                    
//                   </Flex>
//                 )}
//               </ListItem>
              
//             ):
//             (
//               <React.Fragment key={name}>
//                 <ListItem
//                   key={name}
//                   cursor={"pointer"}
//                   py={3}
//                   display={"flex"}
//                   position="relative"
//                   onClick={() => handleDropdownClick(name)}
//                   mt={[1, 2, 5]}
//                 >
//                   <Box w="full">
//                     <Flex alignItems={"center"} minW={"80%"} gap={3} px={5}>
//                       {pathname.includes("user-management") ||
//                       pathname.includes("Fee Management") ||
//                       pathname.includes("Approval") ||
//                       pathname.includes("Report") ||
//                       pathname.includes("Exam Setup")
//                       ? (
//                         <Box
//                           position={"absolute"}
//                           left={0}
//                           width={"full"}
//                           height={"full"}
//                           zIndex={1}
//                         />
//                       ): null}
//                       <ListIcon
//                         zIndex={2}
//                         flexShrink={0}
//                         flexGrow={0}
//                         as={icon}
//                         m={0}
//                         color={selectedMenu === name ? "#D11A2A" : null}
//                       />
//                       <Text zIndex={2} as={"span"} flexGrow={1} color={selectedMenu === name ? "#D11A2A" : null} >
//                         {name}
//                       </Text>
//                       {
//                         selectedMenu === name ? (
//                           <BiCaretUp style={{ marginLeft: "auto", zIndex: 1 }} />
//                           ): (
//                           <BiCaretDown style={{ marginLeft: "auto", zIndex: 1 }} />
//                         )
//                       }
//                     </Flex>
//                   </Box>
//                 </ListItem>
//                 {selectedMenu === name ? (
//                   <Flex direction={"column"}>
//                     {submenu.map(({ name, link }) => {
//                       return (
//                         <Box
//                           pl={9}
//                           as={NavLink}
//                           to={link}
//                           py={2}
//                           color={pathname.includes(link) ? "#D11A2A" : "rgba(30, 30, 30, 0.5)"}
//                         >
//                           {({ isActive }) => (
//                             <Flex h="full">
//                               {isActive && (
//                                 <Box
//                                   position={"absolute"}
//                                   left={0}
//                                   width={"full"}
//                                   height={6}
//                                   zIndex={1}
//                                 />
//                               )}
//                               {name}
//                             </Flex>
//                           )}
//                         </Box>
//                       );
//                     })}
//                   </Flex>
//                 ) : null}
//               </React.Fragment>
//             );
//             })}
//           </React.Fragment>
//         ))}
//         <Flex px={5} gap={5} cursor={'pointer'} onClick={signOut}>
//           <IoLogOut style={{height:"30px", width:'30px'}} />
//           <Text  fontWeight={'500'} >Logout</Text>
//         </Flex>
//       </List>
//     </Flex>
//   );
// };

// export default Sidebar;


// import React,{useState} from 'react';
// import { Button, Text, Flex, Select } from '@chakra-ui/react';
// import { HiOutlineArrowLeft, HiArrowRight } from "react-icons/hi";
// import {setItemPerPage} from "../../redux/slices/searchFilterSlice";
// import { useDispatch } from 'react-redux';

// const Pagination = ({ currentPage, setCurrentPage, totalPages, itemsPerPage , totalItems}) => {
//   const [perPageValue, setPerPageValue ]  =  useState(5);
//   const dispatch = useDispatch();

//   const handlePreviousPage = () => {
//     if (currentPage > 1) {
//       setCurrentPage(prevPage => prevPage - 1);
//     }
//   };

//   const handleNextPage = () => {
//     if (currentPage < totalPages) {
//       setCurrentPage(prevPage => prevPage + 1);
//     }
//   };

//   const handleItemPerPage = (e) => {
//     setPerPageValue(e.target.value);
//     dispatch(setItemPerPage(parseInt(e.target.value, 10)));
//   }

//   return (
//     <>
//       {totalPages ? (
//         <Flex justifyContent="center" mt={[6, 12, 12]} alignItems="center" flexDirection={["column", "row", "row"]} gap={3} >
//           <Flex alignItems="center" justifyContent="center">
//             <Text fontSize={["12px", "14px", "14px"]}fontWeight="400" color="#717171" lineHeight="15px">Items per page:</Text>
//             <Select w={'70px'}  border={'0'} color={'#404040'} fontSize={'14px'} fontWeight={'500'} lineHeight={'16px'} focusBorderColor='white'
//                onChange={handleItemPerPage} value={perPageValue}>
//               <option selected value="5">5</option>
//               <option value="10">10</option>
//               <option value="15">15</option>
//               <option value="20">20</option>
//             </Select>
//           </Flex>
//           <Flex justifyContent="center" alignItems="center" fontSize={["12px", "14px", "14px"]}>
//             {currentPage * itemsPerPage - itemsPerPage + 1} - {Math.min(currentPage * itemsPerPage, totalItems)} of { totalItems}
//           </Flex>
//           <Flex alignItems="center" justifyContent="center">
//             <Button
//               onClick={handlePreviousPage}
//               disabled={currentPage === 1}
//               bg="#FFFFFF"
//               color="#717171"
//               fontSize={["12px", "14px", "14px"]}
//               fontWeight="400"
//               _hover={{ bg: "#FFFFFF"}}
//               size="sm"
//               leftIcon={<HiOutlineArrowLeft />}
//               _active={{ bg: "#FFFFFF",  }}
//             >
//             </Button>

//             <Button
//               onClick={handleNextPage}
//               disabled={currentPage === totalPages}
//               bg="#FFFFFF"
//               color="#717171"
//               fontSize={["12px", "14px", "14px"]}
//               fontWeight="400"
//               _hover={{ bg: "#FFFFFF"}}
//               size="sm"
//               rightIcon={<HiArrowRight />}
//               _active={{ bg: "#FFFFFF",  }}
//             >
//             </Button>
//           </Flex>
//         </Flex>
//       ) : null}
//     </>
//   );
// };

// export default Pagination;



// import React, { useState, useEffect } from "react";
// import {
//   Table,
//   Thead,
//   Tbody,
//   Tr,
//   Th,
//   Td,
//   TableContainer,
// } from "@chakra-ui/react";
// import DotLoader from "./loaders/DotLoader";
// import { useSelector } from "react-redux";
// import Pagination from "./layout/Pagination";

// const CustomTable = ({
//   sn = true,
//   data,
//   dataKeys,
//   transformRow,
//   theadBg,
//   pageNumber,
//   pageCount,
//   title,
//   isloading,
//   variant = true,
//   onClickRowAction,
//   showPagination = true
// }) => {
//   let initialCount =
//     pageNumber && pageCount ? pageNumber * pageCount - pageCount : 0;

//   const [loading, setLoading] = useState(true);
//   const [filteredData, setFilteredData] = useState([]);
//   const [currentPage, setCurrentPage] = useState(1);
//   const searchTerm = useSelector((state) => state?.searchFilter?.searchData);
//   const filterTerm = useSelector((state) => state?.searchFilter?.filterData);
//   const itemsPage = useSelector((state) => state?.searchFilter?.itemPerPage);
//   const itemsPerPage = itemsPage ? itemsPage : 5;

//   useEffect(() => {
//     setCurrentPage(1); // Reset current page to 1 whenever search term changes
//   }, [searchTerm, itemsPage]);

//   const totalPages = showPagination ? Math.ceil(filteredData?.length / itemsPerPage) : Math.ceil(filteredData?.length);
//   const startIndex = (currentPage - 1) * itemsPerPage;
//   const endIndex = startIndex + itemsPerPage;
//   const slicedData = showPagination ? filteredData?.slice(startIndex, endIndex) : filteredData;
//   const paginationData = {
//     currentPage,
//     setCurrentPage,
//     totalPages,
//     itemsPerPage,
//     totalItems: filteredData?.length,
//   };

//   useEffect(() => {
//     setLoading(true);
//     const dataArray = Array.isArray(data) ? data : [data];
//     if (dataArray) {
//       let filtered = dataArray.filter((row) => {
//         if (!searchTerm && !filterTerm) {
//           setLoading(false);
//           setFilteredData(data);
//         }
//         // Filter based on searchTerm
//         if (searchTerm && searchTerm !== "") {
//           setLoading(false);
//           // Check each field in the row
//           for (const field in row) {
//             if (Object.hasOwnProperty.call(row, field)) {
//               const value = row[field];
//               // If the value is an array, check each item in the array
//               if (Array.isArray(value)) {
//                 for (const item of value) {
//                   // Check if any field in the nested object contains the searchTerm
//                   for (const nestedField in item) {
//                     if (Object.hasOwnProperty.call(item, nestedField)) {
//                       const nestedValue = item[nestedField];
//                       if (
//                         nestedValue &&
//                         nestedValue
//                           .toString()
//                           .toLowerCase()
//                           .includes(searchTerm.toLowerCase())
//                       ) {
//                         return true; // If found, include the row in filtered results
//                       }
//                     }
//                   }
//                 }
//               } else {
//                 // For non-array values, check if the value contains the searchTerm
//                 const stringValue = value && value.toString().toLowerCase();
//                 if (
//                   stringValue &&
//                   stringValue.includes(searchTerm.toLowerCase())
//                 ) {
//                   return true; // If found, include the row in filtered results
//                 }
//               }
//             }
//           }
//           return false; // If searchTerm not found in any field, exclude the row
//         }
//         // Filter based on filterTerm
//         if (filterTerm && filterTerm !== "") {
//           // Check if filterTerm is contained in dataKeys
//           setLoading(false);
//           // console.log(dataKeys);
//           if (!dataKeys.includes(filterTerm)) {
//             return false;
//           }
//           // Check if any row in the column corresponding to filterTerm is empty or null
//           const columnValues = row[filterTerm];
//           if (
//             !columnValues ||
//             (Array.isArray(columnValues) && columnValues.length === 0)
//           ) {
//             return false;
//           }
//         }
//         return true;
//       });
//       setFilteredData(filtered);
//     }
//     setLoading(false);
//   }, [data, searchTerm, filterTerm, dataKeys, itemsPage]);

//   return (
//     <>
//       <TableContainer className="text-xs font-light"
//         sx={{
//           overflowY: "scroll",
//           scrollbarWidth: "none", 
//           msOverflowStyle: "none", 
//           "-ms-overflow-style": "none", 
//           "&::-webkit-scrollbar": {
//               display: "none", 
//           },
//           }}
//           overflowY={"auto"} 
//       >
//         <Table>
//           <Thead background={theadBg ? theadBg : "#D7343914"} width={"100%"}>
//             <Tr color="#515151">
//               {sn && (
//                 <Th style={{ maxWidth: 70, paddingLeft: 15 }} color="#515151">
//                   s/n
//                 </Th>
//               )}
//               {dataKeys && dataKeys?.length > 0  &&
//                 dataKeys?.map((item, titleKey) => (
//                   <Th key={titleKey} color="#515151">
//                     {title[item]}
//                   </Th>
//                 ))}
//             </Tr>
//           </Thead>
//           <Tbody>
//             {slicedData && slicedData?.length > 0 ? (
//               slicedData?.map((row, rowIndex) => {
//                 const rowObj = transformRow ? transformRow(row) : row;
//                 initialCount++;
//                 return (
//                   <React.Fragment key={initialCount}>
//                     <Tr
//                       onClick={onClickRowAction}
//                       cursor={onClickRowAction && "pointer"}
//                       // _hover={{ backgroundColor: "#F4FFFB" }}
//                       bg={variant && rowIndex % 2 === 1 ? "#F9F8F8" : ""}
//                     >
//                       {sn && (
//                         <Td
//                           style={{ maxWidth: 70, paddingLeft: 15 }}
//                           color={"#515151"}
//                           lineHeight={"20px"}
//                         >
//                           <b>{initialCount}.</b>
//                         </Td>
//                       )}
//                       {Object.keys(rowObj).map((key, columnIndex) => {
//                         const cellData = rowObj[key];
//                         return (
//                           <Td key={`${rowIndex}-${columnIndex}`}>
//                             {Array.isArray(cellData)
//                               ? cellData.map((item, itemIndex) => (
//                                   <div
//                                     key={`${rowIndex}-${columnIndex}-${itemIndex}`}
//                                   >
//                                     {item}
//                                   </div>
//                                 ))
//                               : cellData}
//                           </Td>
//                         );
//                       })}
//                     </Tr>
//                   </React.Fragment>
//                 );
//               })
//             ) : loading || isloading? (
//               <Tr>
//                 <Td
//                   style={{textAlign: "center" }}
//                   colSpan={
//                     slicedData && sn
//                       ? Object.keys(dataKeys)?.length + 1
//                       : Object.keys(dataKeys)?.length
//                   }
//                 >
//                   <div className="text-center" style={{ width: "100%" }}>
//                     <DotLoader />
//                   </div>
//                 </Td>
//               </Tr>
//             ) : (
//               <Tr>
//                 <Td
//                   style={{ color: "red", textAlign: "center" }}
//                   colSpan={sn ? dataKeys?.length + 1 : dataKeys?.length}
//                 >
//                   No data found.
//                 </Td>
//               </Tr>
//             )}
//           </Tbody>
//         </Table>
//       </TableContainer>
//       {(slicedData && slicedData?.length > 0) && showPagination  ? (
//         <Pagination {...paginationData} />
//       ) : null}

//     </>
//   );
// };

// export default CustomTable;


