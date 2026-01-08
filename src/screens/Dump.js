// import { AiOutlineUser } from "react-icons/ai";
// import { MdInsertChart } from "react-icons/md";
// import { IoNotifications } from "react-icons/io5";
// import { HiMiniTicket } from "react-icons/hi2";
// import { CgFileDocument } from "react-icons/cg";
// import { RxDashboard } from "react-icons/rx";
// import { FaCalendarAlt } from "react-icons/fa";
// import { FiActivity } from "react-icons/fi";
// import { AiTwotoneMail } from "react-icons/ai";

//  const generateMenu = (result) => {
//   // console.log('result', result );
//   const menu =  [
//     {
//       heading: "MAIN MENU",
//       items: result?.reduce((acc, item) => {
//         // console.log('item', item.permissions)
//         item?.permissions?.map((item) => {
//           if (item.moduleDesc === "Dashboard") {
//             const existingDashboardItem = acc.find(menuItem => menuItem.name === "Dashboard");
//             if (!existingDashboardItem) {
//               acc.push({
//                 name: "Dashboard",
//                 link: "/dashboard",
//                 icon: RxDashboard,
//               });
//             }
//           } else {
//             const existingItem = acc.find(menuItem => menuItem.name === item.moduleDesc);
//             if (existingItem) {
//               const existingResource = existingItem.submenu.find(submenuItem => submenuItem.name === item.resourceDesc);
//               if (!existingResource) {
//                 existingItem.submenu.push({
//                   name: item.resourceDesc,
//                   link: `/${item.moduleDesc?.replace(/\s+/g, '').toLowerCase()}/${item.resourceDesc?.replace(/\s+/g, '').toLowerCase()}`
//                 });
//               }
//             } else {
//               let icon;
//               switch (item.moduleDesc) {
//                 case "UserManagement":
//                 case "User Management":
//                   icon = MdInsertChart;
//                   break;
//                 case "EventManagement":
//                 case "Event Management":
//                   icon = HiMiniTicket;
//                   break;
//                 case "FeeManagement":
//                 case "Fee Management":
//                   icon = FaCalendarAlt;
//                   break;
//                 case "Approval":
//                   icon = FiActivity;
//                   break;
//                 case "DepartmentManagement":
//                 case "Department Management":
//                   icon = FaCalendarAlt;
//                   break;
//                 case "Report":
//                   icon = FaCalendarAlt;
//                   break;
//                 case "ExamSetup":
//                 case "Exam Setup":
//                   icon = CgFileDocument;
//                   break;
//                 default:
//                   icon = FaCalendarAlt;
//               }

//               acc.push({
//                 name: item.moduleDesc,
//                 icon: icon,
//                 submenu: [
//                   {
//                     name: item.resourceDesc,
//                     link: `/${item.moduleDesc?.replace(/\s+/g, '').toLowerCase()}/${item.resourceDesc?.replace(/\s+/g, '').toLowerCase()}`
//                   }
//                 ]
//               });
//             }
//           }
//           return null;
//         })
//         return acc;
//       }, [])
//     },
//     {
//       heading: "OTHER MENU",
//       items: [
//         { name: "Announcement", link: "/announcement", icon: IoNotifications },
//         { name: "Profile", link: "/profile", icon: AiOutlineUser },
//         { name: "Email", link: "/email", icon: AiTwotoneMail },
//       ],
//     },
//   ]
//   return menu;
// }

// export { generateMenu };

// import {
//     Box,
//     Flex,
//     Image,
//     List,
//     ListIcon,
//     ListItem,
//     Text,
//   } from "@chakra-ui/react";
//   import React, { useEffect, useState } from "react";
//   import { NavLink } from "react-router-dom";
//   // import menu from "./sideBarLinks";
//   import { generateMenu } from "./sideBarLinks";
//   import { useLocation } from "react-router-dom";
//   import {
//     // useSelector,
//     useDispatch,
//     useSelector,
//   } from "react-redux";
//   import icsanLogo from "../../Assets/Images/icsan-logo.svg";
//   import { IoLogOut } from "react-icons/io5";
//   import { removeUser } from "../../redux/slices/authSlice";
//   import { useNavigate } from "react-router-dom";
//   import { BiCaretDown, BiCaretUp } from "react-icons/bi";

//   const Sidebar = () => {
//     const navigate = useNavigate();
//     const dispatch = useDispatch();
//     const [selectedMenu, setSelectedMenu] = useState(null);
//     const { pathname } = useLocation();
//     const [isCollapsed] = useState(false);
//     const [menu, setMenu] = useState("");
//     const Permissions = useSelector((state) => state.auth?.Permissions);
//     // console.log(Permissions);
//     // const userRole = useSelector((state) => state.auth?.user?.role);
//     useEffect(() => {
//       if (Array.isArray(Permissions)) {
//         const result = generateMenu(Permissions);
//         setMenu(result);
//       } else if (Permissions) {
//         // Convert Permissions into an array
//         const result = generateMenu([Permissions]);
//         setMenu(result);
//       }
//     }, [Permissions]);
//     const handleMenuItemClick = (name) => {
//       if (selectedMenu === name) {
//         setSelectedMenu(null);
//       } else {
//         setSelectedMenu(name);
//       }
//     };

//     const handleDropdownClick = (name) => {
//       if (selectedMenu === name) {
//         setSelectedMenu(null);
//       } else {
//         setSelectedMenu(name);
//       }
//     };

//     const signOut = () => {
//       dispatch(removeUser());
//       navigate("/");
//     };

//     return (
//       <Flex
//         as={"nav"}
//         pt={5}
//         direction="column"
//         w={isCollapsed ? "5rem" : "20%"}
//         bgColor={"#FFFFFF"}
//         h="100%"
//         color={"rgba(30, 30, 30, 0.5)"}
//         transition={"all 0.5s ease"}
//         position={"fixed"}
//         align={"center"}
//         left={0}
//         top={0}
//         bottom={0}
//         zIndex={100}
//         display={["none", "none", "none", "flex"]}
//       >
//         <Box h="3rem">
//           <Image src={icsanLogo} alt="NCS Logo" />
//         </Box>
//         <List
//           mt={5}
//           pt={5}
//           pb={10}
//           spacing={5}
//           alignSelf={"stretch"}
//           sx={{
//             "& svg": {
//               width: "1.5rem",
//               height: "1.5rem",
//               "& + span": {
//                 display: isCollapsed ? "none" : "inline",
//               },
//             },
//             overflowY: "scroll",
//             "&::-webkit-scrollbar": {
//               width: "0px",
//             },
//             scrollbarWidth: "none",
//           }}
//         >
//           {menu &&
//             menu?.map((section) => (
//               <React.Fragment key={section.heading}>
//                 <Text
//                   px={5}
//                   fontWeight={"400"}
//                   fontSize={"12px"}
//                   color="rgba(30, 30, 30, 0.5)"
//                 >
//                   {section.heading}
//                 </Text>
//                 {section.items.map(({ name, link, icon, submenu }) => {
//                   return !submenu ? (
//                     <ListItem
//                       key={name}
//                       as={NavLink}
//                       to={link}
//                       py={3}
//                       display={"flex"}
//                       justify={"center"}
//                       position="relative"
//                       onClick={() => handleMenuItemClick(name)}
//                     >
//                       {({ isActive }) => (
//                         <Flex
//                           alignItems={"center"}
//                           // color={selectedMenu === name ? "#D11A2A" : null}
//                           color={
//                             pathname.includes(link)
//                               ? "#D11A2A"
//                               : "rgba(30, 30, 30, 0.5)"
//                           }
//                           minW={"80%"}
//                           // mx="auto"
//                           gap={3}
//                           px={5}
//                         >
//                           <Box
//                             position={"absolute"}
//                             left={0}
//                             width={"full"}
//                             height={"full"}
//                             zIndex={-1}
//                             // bg={isActive && ""}
//                           />
//                           <ListIcon
//                             // flexShrink={0}
//                             // flexGrow={0}
//                             // flexBasis={"3.5rem"}
//                             as={icon}
//                             m={0}
//                             opacity={isCollapsed && !isActive && 0.5}
//                           />
//                           <Box as={"span"} flexGrow={1}>
//                             {name}
//                           </Box>
//                         </Flex>
//                       )}
//                     </ListItem>
//                   ) : (
//                     <React.Fragment key={name}>
//                       <ListItem
//                         key={name}
//                         cursor={"pointer"}
//                         py={3}
//                         display={"flex"}
//                         position="relative"
//                         onClick={() => handleDropdownClick(name)}
//                         mt={[1, 2, 5]}
//                       >
//                         <Box w="full">
//                           <Flex alignItems={"center"} minW={"80%"} gap={3} px={5}>
//                             {pathname.includes("userManagement") ||
//                             pathname.includes("FeeManagement") ||
//                             pathname.includes("Approval") ||
//                             pathname.includes("Report") ||
//                             pathname.includes("DepartmentManagement") ||
//                             pathname.includes("ExamSetup") ? (
//                               <Box
//                                 position={"absolute"}
//                                 left={0}
//                                 width={"full"}
//                                 height={"full"}
//                                 zIndex={1}
//                               />
//                             ) : null}
//                             <ListIcon
//                               zIndex={2}
//                               flexShrink={0}
//                               flexGrow={0}
//                               as={icon}
//                               m={0}
//                               color={selectedMenu === name ? "#D11A2A" : null}
//                               // color={pathname.includes(link) ? "#D11A2A" : "rgba(30, 30, 30, 0.5)"}
//                             />
//                             <Text
//                               maxW={[null, null, null, "80px", "150px"]}
//                               zIndex={2}
//                               as={"span"}
//                               flexGrow={1}
//                               color={selectedMenu === name ? "#D11A2A" : null}
//                             >
//                               {name}
//                             </Text>
//                             {selectedMenu === name ? (
//                               <BiCaretUp
//                                 style={{ marginLeft: "auto", zIndex: 1 }}
//                               />
//                             ) : (
//                               <BiCaretDown
//                                 style={{ marginLeft: "auto", zIndex: 1 }}
//                               />
//                             )}
//                           </Flex>
//                         </Box>
//                       </ListItem>
//                       {selectedMenu === name ? (
//                         <Flex direction={"column"}>
//                           {submenu.map(({ name, link }) => {
//                             return (
//                               <Box
//                                 pl={9}
//                                 as={NavLink}
//                                 to={link}
//                                 py={2}
//                                 color={
//                                   pathname.includes(link)
//                                     ? "#D11A2A"
//                                     : "rgba(30, 30, 30, 0.5)"
//                                 }
//                               >
//                                 {({ isActive }) => (
//                                   <Flex h="full">
//                                     {isActive && (
//                                       <Box
//                                         position={"absolute"}
//                                         left={0}
//                                         width={"full"}
//                                         height={6}
//                                         zIndex={1}
//                                       />
//                                     )}
//                                     {name}
//                                   </Flex>
//                                 )}
//                               </Box>
//                             );
//                           })}
//                         </Flex>
//                       ) : null}
//                     </React.Fragment>
//                   );
//                 })}
//               </React.Fragment>
//             ))}
//           <Flex px={5} gap={5} cursor={"pointer"} onClick={signOut}>
//             <IoLogOut style={{ height: "30px", width: "30px" }} />
//             <Text fontWeight={"500"}>Logout</Text>
//           </Flex>
//         </List>
//       </Flex>
//     );
//   };

//   export default Sidebar;

// import {
//     Drawer,
//     DrawerBody,
//     DrawerHeader,
//     DrawerOverlay,
//     DrawerContent,
//     List,
//     ListItem,
//     Box,
//     Flex,
//     ListIcon,
//     Avatar,
//     Text,
//   } from "@chakra-ui/react";
//   import { useLocation } from "react-router-dom";
//   import React, {useState, useEffect} from "react";
//   import { NavLink, useNavigate } from "react-router-dom";
//   // import menu from "./sideBarLinks";
//   import { generateMenu} from './sideBarLinks';
//   import { useSelector, useDispatch } from "react-redux";
//   import { IoLogOut } from "react-icons/io5";
//   import { removeUser } from "../../redux/slices/authSlice";
//   import { BiCaretDown, BiCaretUp } from "react-icons/bi";

//   const MobileSidebar = ({ isOpen, btnRef, onClose }) => {
//     const navigate = useNavigate();
//     const dispatch = useDispatch()
//     const [selectedMenu, setSelectedMenu] = useState(null);
//     const { pathname } = useLocation();
//     const [isCollapsed] = useState(false);
//     // const userRole = useSelector((state) => state.auth?.user?.role);
//     const auth = useSelector((state) => state.auth?.user);
//     const [menu, setMenu] = useState('');
//     const Permissions = useSelector((state) => state.auth?.Permissions);
//     // console.log(Permissions);
//     // const userRole = useSelector((state) => state.auth?.user?.role);
//     useEffect(() => {
//       if (Array.isArray(Permissions)) {
//         const result = generateMenu(Permissions);
//         setMenu(result);
//       } else if (Permissions) {
//         // Convert Permissions into an array
//         const result = generateMenu([Permissions]);
//         setMenu(result);
//       }
//     }, [Permissions]);

//     const handleMenuItemClick = (name) => {
//       if (selectedMenu === name) {
//         setSelectedMenu(null);
//       } else {
//         setSelectedMenu(name);
//         onClose();
//       }
//     };

//     const handleDropdownClick = (name) => {
//       if (selectedMenu === name) {
//         setSelectedMenu(null);
//       } else {
//         setSelectedMenu(name);
//       }
//     };

//     const signOut = () => {
//       dispatch(removeUser())
//       navigate("/")
//     }

//     return (
//       <>
//         <Drawer
//           isOpen={isOpen}
//           placement="left"
//           onClose={onClose}
//           finalFocusRef={btnRef}
//         >
//           <DrawerOverlay />
//           <DrawerContent bgColor={"#FFFFFF"} color={"rgba(30, 30, 30, 0.5)"}>
//             <DrawerHeader>
//               <Flex
//                 alignItems={"center"}
//                 gap={4}
//                 onClick={() => {
//                   onClose();
//                   navigate("profile");
//                 }}
//                 cursor={"pointer"}
//               >
//                 <Avatar
//                   name={auth?.fullName}
//                   color={"brand.primary"}
//                   bg={"white"}
//                 />

//                 <Flex direction={"column"} lineHeight={1} gap={2}>
//                   <Text fontWeight={"500"}>{auth?.firstName + "" + auth?.lastName}</Text>
//                   <Text fontSize={"sm"}>{auth?.type}</Text>
//                 </Flex>
//               </Flex>
//             </DrawerHeader>

//             <DrawerBody px={0}>
//               <List
//                 mt={5}
//                 spacing={5}
//                 alignSelf={"stretch"}
//                 sx={{
//                   "& svg": {
//                     width: "1.5rem",
//                     height: "1.5rem",
//                   },
//                   overflowY: "scroll",
//                   "&::-webkit-scrollbar": {
//                     width: "0px",
//                   },
//                   scrollbarWidth: "none",
//                 }}
//               >
//                 {menu && menu?.map((section) => (
//             <React.Fragment key={section.heading}>
//               <Text px={5} fontWeight={'400'} fontSize={'12px'} color="rgba(30, 30, 30, 0.5)">{section.heading}</Text>
//               {section.items.map(({ name, link, icon, submenu }) => {
//               return !submenu ? (
//                 <ListItem
//                   key={name}
//                   as={NavLink}
//                   to={link}
//                   py={3}
//                   display={"flex"}
//                   justify={"center"}
//                   position="relative"
//                   onClick={() => handleMenuItemClick(name)}
//                 >
//                   {({ isActive }) => (
//                     <Flex
//                       alignItems={"center"}
//                       // color={selectedMenu === name ? "#D11A2A" : null}
//                       color={pathname.includes(link) ? "#D11A2A" : "rgba(30, 30, 30, 0.5)"}
//                       minW={"80%"}
//                       // mx="auto"
//                       gap={3}
//                       px={5}
//                     >
//                       <Box
//                         position={"absolute"}
//                         left={0}
//                         width={"full"}
//                         height={"full"}
//                         zIndex={-1}
//                         // bg={isActive && ""}
//                       />
//                       <ListIcon
//                         // flexShrink={0}
//                         // flexGrow={0}
//                         // flexBasis={"3.5rem"}
//                         as={icon}
//                         m={0}
//                         opacity={isCollapsed && !isActive && 0.5}
//                       />
//                       <Box as={"span"} flexGrow={1} >
//                         {name}
//                       </Box>

//                     </Flex>
//                   )}
//                 </ListItem>

//               ):
//               (
//                 <React.Fragment key={name}>
//                   <ListItem
//                     key={name}
//                     cursor={"pointer"}
//                     py={3}
//                     display={"flex"}
//                     position="relative"
//                     onClick={() => handleDropdownClick(name)}
//                     mt={[1, 2, 5]}
//                   >
//                     <Box w="full">
//                       <Flex alignItems={"center"} minW={"80%"} gap={3} px={5}>
//                         {pathname.includes("user-management") ||
//                         pathname.includes("Subscription Management") ||
//                         pathname.includes("Approval") ||
//                         pathname.includes("Report") ||
//                         pathname.includes("Exam Setup")
//                         ? (
//                           <Box
//                             position={"absolute"}
//                             left={0}
//                             width={"full"}
//                             height={"full"}
//                             zIndex={1}
//                           />
//                         ): null}
//                         <ListIcon
//                           zIndex={2}
//                           flexShrink={0}
//                           flexGrow={0}
//                           as={icon}
//                           m={0}
//                           color={selectedMenu === name ? "#D11A2A" : null}
//                         />
//                         <Text zIndex={2} as={"span"} flexGrow={1} color={selectedMenu === name ? "#D11A2A" : null} >
//                           {name}
//                         </Text>
//                         {
//                           selectedMenu === name ? (
//                             <BiCaretUp style={{ marginLeft: "auto", zIndex: 1 }} />
//                             ): (
//                             <BiCaretDown style={{ marginLeft: "auto", zIndex: 1 }} />
//                           )
//                         }
//                       </Flex>
//                     </Box>
//                   </ListItem>
//                   {selectedMenu === name ? (
//                     <Flex direction={"column"}>
//                       {submenu.map(({ name, link }) => {
//                         return (
//                           <Box
//                             pl={9}
//                             onClick={onClose}
//                             as={NavLink}
//                             to={link}
//                             py={2}
//                             color={pathname.includes(link) ? "#D11A2A" : "rgba(30, 30, 30, 0.5)"}
//                           >
//                             {({ isActive }) => (
//                               <Flex h="full">
//                                 {isActive && (
//                                   <Box
//                                     position={"absolute"}
//                                     left={0}
//                                     width={"full"}
//                                     height={6}
//                                     zIndex={1}
//                                   />
//                                 )}
//                                 {name}
//                               </Flex>
//                             )}
//                           </Box>
//                         );
//                       })}
//                     </Flex>
//                   ) : null}
//                 </React.Fragment>
//               );
//               })}
//             </React.Fragment>
//           ))}
//           <Flex px={5} gap={5} cursor={'pointer'} onClick={signOut}>
//             <IoLogOut style={{height:"30px", width:'30px'}} />
//             <Text  fontWeight={'500'} >Logout</Text>
//           </Flex>
//               </List>
//             </DrawerBody>
//           </DrawerContent>
//         </Drawer>
//       </>
//     );
//   };

//   export default MobileSidebar;

// originally before correction
// import { AiOutlineUser } from "react-icons/ai";
// import { MdInsertChart } from "react-icons/md";
// import { IoNotifications } from "react-icons/io5";
// import { HiMiniTicket } from "react-icons/hi2";
// import { CgFileDocument } from "react-icons/cg";
// import { RxDashboard } from "react-icons/rx";
// import { FaCalendarAlt } from "react-icons/fa";
// import { FiActivity } from "react-icons/fi";
// import { AiTwotoneMail } from "react-icons/ai";
// import { result } from "../../data/mock";

// const menu =  [
//   {
//     heading: "MAIN MENU",
//     items: result.reduce((acc, item) => {
//       if (item.module === "Dashboard") {
//         const existingDashboardItem = acc.find(menuItem => menuItem.name === "Dashboard");
//         if (!existingDashboardItem) {
//           acc.push({
//             name: "Dashboard",
//             link: "/dashboard",
//             icon: RxDashboard,
//           });
//         }
//       } else {
//         const existingItem = acc.find(menuItem => menuItem.name === item.module);
//         if (existingItem) {
//           const existingResource = existingItem.submenu.find(submenuItem => submenuItem.name === item.resource);
//           if (!existingResource) {
//             existingItem.submenu.push({
//               name: item.resource,
//               link: `/${item.module.replace(/\s+/g, '').toLowerCase()}/${item.resource.replace(/\s+/g, '').toLowerCase()}`
//             });
//           }
//         } else {
//           let icon;
//           switch (item.module) {
//             case "UserManagement":
//             case "User Management":
//               icon = MdInsertChart;
//               break;
//             case "EventManagement":
//             case "Event Management":
//               icon = HiMiniTicket;
//               break;
//             case "FeeManagement":
//             case "Fee Management":
//               icon = FaCalendarAlt;
//               break;
//             case "Approval":
//               icon = FiActivity;
//               break;
//             case "DepartmentManagement":
//             case "Department Management":
//               icon = FaCalendarAlt;
//               break;
//             case "Report":
//               icon = FaCalendarAlt;
//               break;
//             case "ExamSetup":
//             case "Exam Setup":
//               icon = CgFileDocument;
//               break;
//             default:
//               icon = FaCalendarAlt;
//           }

//           acc.push({
//             name: item.module,
//             icon: icon,
//             submenu: [
//               {
//                 name: item.resource,
//                 link: `/${item.module.replace(/\s+/g, '').toLowerCase()}/${item.resource.replace(/\s+/g, '').toLowerCase()}`
//               }
//             ]
//           });
//         }
//       }
//       return acc;
//     }, [])
//   },
//   {
//     heading: "OTHER MENU",
//     items: [
//       { name: "Announcement", link: "/announcement", icon: IoNotifications },
//       { name: "Profile", link: "/profile", icon: AiOutlineUser },
//       { name: "Email", link: "/email", icon: AiTwotoneMail },
//     ],
//   },
// ]

// export default menu;

// import { Box, Flex, Image, List, ListIcon, ListItem, Text, } from "@chakra-ui/react";
// import React, { useState } from "react";
// import { NavLink } from "react-router-dom";
// import menu from "./sideBarLinks";
// import { useLocation } from "react-router-dom";
// import {
//   // useSelector,
//   useDispatch } from "react-redux";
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
//   // const userRole = useSelector((state) => state.auth?.user?.role);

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
//           "&::-webkit-scrollbar": {
//             width: "0px",
//           },
//           scrollbarWidth: "none",
//         }}
//       >
//         {menu?.map((section) => (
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
//                     // color={selectedMenu === name ? "#D11A2A" : null}
//                     color={pathname.includes(link) ? "#D11A2A" : "rgba(30, 30, 30, 0.5)"}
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
//                   <Box w="full" >
//                     <Flex alignItems={"center"} minW={"80%"} gap={3} px={5}>
//                       {pathname.includes("userManagement") ||
//                       pathname.includes("FeeManagement") ||
//                       pathname.includes("Approval") ||
//                       pathname.includes("Report") ||
//                       pathname.includes("DepartmentManagement") ||
//                       pathname.includes("ExamSetup")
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
//                         // color={pathname.includes(link) ? "#D11A2A" : "rgba(30, 30, 30, 0.5)"}
//                       />
//                       <Text maxW={[null,null, null,'80px', '150px']} zIndex={2} as={"span"} flexGrow={1} color={selectedMenu === name ? "#D11A2A" : null} >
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

// import {
//     Drawer,
//     DrawerBody,
//     DrawerHeader,
//     DrawerOverlay,
//     DrawerContent,
//     List,
//     ListItem,
//     Box,
//     Flex,
//     ListIcon,
//     Avatar,
//     Text,
//   } from "@chakra-ui/react";
//   import { useLocation } from "react-router-dom";
//   import React, {useState} from "react";
//   import { NavLink, useNavigate } from "react-router-dom";
//   import menu from "./sideBarLinks";
//   import { useSelector, useDispatch } from "react-redux";
//   import { IoLogOut } from "react-icons/io5";
//   import { removeUser } from "../../redux/slices/authSlice";
//   import { BiCaretDown, BiCaretUp } from "react-icons/bi";

//   const MobileSidebar = ({ isOpen, btnRef, onClose }) => {
//     const navigate = useNavigate();
//     const dispatch = useDispatch()
//     const [selectedMenu, setSelectedMenu] = useState(null);
//     const { pathname } = useLocation();
//     const [isCollapsed] = useState(false);
//     // const userRole = useSelector((state) => state.auth?.user?.role);
//     const auth = useSelector((state) => state.auth?.user);

//     const handleMenuItemClick = (name) => {
//       if (selectedMenu === name) {
//         setSelectedMenu(null);
//       } else {
//         setSelectedMenu(name);
//         onClose();
//       }
//     };

//     const handleDropdownClick = (name) => {
//       if (selectedMenu === name) {
//         setSelectedMenu(null);
//       } else {
//         setSelectedMenu(name);
//       }
//     };

//     const signOut = () => {
//       dispatch(removeUser())
//       navigate("/")
//     }

//     return (
//       <>
//         <Drawer
//           isOpen={isOpen}
//           placement="left"
//           onClose={onClose}
//           finalFocusRef={btnRef}
//         >
//           <DrawerOverlay />
//           <DrawerContent bgColor={"#FFFFFF"} color={"rgba(30, 30, 30, 0.5)"}>
//             <DrawerHeader>
//               <Flex
//                 alignItems={"center"}
//                 gap={4}
//                 onClick={() => {
//                   onClose();
//                   navigate("profile");
//                 }}
//                 cursor={"pointer"}
//               >
//                 <Avatar
//                   name={auth?.fullName}
//                   color={"brand.primary"}
//                   bg={"white"}
//                 />

//                 <Flex direction={"column"} lineHeight={1} gap={2}>
//                   <Text fontWeight={"500"}>{auth?.firstName + "" + auth?.lastName}</Text>
//                   <Text fontSize={"sm"}>{auth?.type}</Text>
//                 </Flex>
//               </Flex>
//             </DrawerHeader>

//             <DrawerBody px={0}>
//               <List
//                 mt={5}
//                 spacing={5}
//                 alignSelf={"stretch"}
//                 sx={{
//                   "& svg": {
//                     width: "1.5rem",
//                     height: "1.5rem",
//                   },
//                   overflowY: "scroll",
//                   "&::-webkit-scrollbar": {
//                     width: "0px",
//                   },
//                   scrollbarWidth: "none",
//                 }}
//               >
//                 {menu?.map((section) => (
//             <React.Fragment key={section.heading}>
//               <Text px={5} fontWeight={'400'} fontSize={'12px'} color="rgba(30, 30, 30, 0.5)">{section.heading}</Text>
//               {section.items.map(({ name, link, icon, submenu }) => {
//               return !submenu ? (
//                 <ListItem
//                   key={name}
//                   as={NavLink}
//                   to={link}
//                   py={3}
//                   display={"flex"}
//                   justify={"center"}
//                   position="relative"
//                   onClick={() => handleMenuItemClick(name)}
//                 >
//                   {({ isActive }) => (
//                     <Flex
//                       alignItems={"center"}
//                       // color={selectedMenu === name ? "#D11A2A" : null}
//                       color={pathname.includes(link) ? "#D11A2A" : "rgba(30, 30, 30, 0.5)"}
//                       minW={"80%"}
//                       // mx="auto"
//                       gap={3}
//                       px={5}
//                     >
//                       <Box
//                         position={"absolute"}
//                         left={0}
//                         width={"full"}
//                         height={"full"}
//                         zIndex={-1}
//                         // bg={isActive && ""}
//                       />
//                       <ListIcon
//                         // flexShrink={0}
//                         // flexGrow={0}
//                         // flexBasis={"3.5rem"}
//                         as={icon}
//                         m={0}
//                         opacity={isCollapsed && !isActive && 0.5}
//                       />
//                       <Box as={"span"} flexGrow={1} >
//                         {name}
//                       </Box>

//                     </Flex>
//                   )}
//                 </ListItem>

//               ):
//               (
//                 <React.Fragment key={name}>
//                   <ListItem
//                     key={name}
//                     cursor={"pointer"}
//                     py={3}
//                     display={"flex"}
//                     position="relative"
//                     onClick={() => handleDropdownClick(name)}
//                     mt={[1, 2, 5]}
//                   >
//                     <Box w="full">
//                       <Flex alignItems={"center"} minW={"80%"} gap={3} px={5}>
//                         {pathname.includes("user-management") ||
//                         pathname.includes("Subscription Management") ||
//                         pathname.includes("Approval") ||
//                         pathname.includes("Report") ||
//                         pathname.includes("Exam Setup")
//                         ? (
//                           <Box
//                             position={"absolute"}
//                             left={0}
//                             width={"full"}
//                             height={"full"}
//                             zIndex={1}
//                           />
//                         ): null}
//                         <ListIcon
//                           zIndex={2}
//                           flexShrink={0}
//                           flexGrow={0}
//                           as={icon}
//                           m={0}
//                           color={selectedMenu === name ? "#D11A2A" : null}
//                         />
//                         <Text zIndex={2} as={"span"} flexGrow={1} color={selectedMenu === name ? "#D11A2A" : null} >
//                           {name}
//                         </Text>
//                         {
//                           selectedMenu === name ? (
//                             <BiCaretUp style={{ marginLeft: "auto", zIndex: 1 }} />
//                             ): (
//                             <BiCaretDown style={{ marginLeft: "auto", zIndex: 1 }} />
//                           )
//                         }
//                       </Flex>
//                     </Box>
//                   </ListItem>
//                   {selectedMenu === name ? (
//                     <Flex direction={"column"}>
//                       {submenu.map(({ name, link }) => {
//                         return (
//                           <Box
//                             pl={9}
//                             onClick={onClose}
//                             as={NavLink}
//                             to={link}
//                             py={2}
//                             color={pathname.includes(link) ? "#D11A2A" : "rgba(30, 30, 30, 0.5)"}
//                           >
//                             {({ isActive }) => (
//                               <Flex h="full">
//                                 {isActive && (
//                                   <Box
//                                     position={"absolute"}
//                                     left={0}
//                                     width={"full"}
//                                     height={6}
//                                     zIndex={1}
//                                   />
//                                 )}
//                                 {name}
//                               </Flex>
//                             )}
//                           </Box>
//                         );
//                       })}
//                     </Flex>
//                   ) : null}
//                 </React.Fragment>
//               );
//               })}
//             </React.Fragment>
//           ))}
//           <Flex px={5} gap={5} cursor={'pointer'} onClick={signOut}>
//             <IoLogOut style={{height:"30px", width:'30px'}} />
//             <Text  fontWeight={'500'} >Logout</Text>
//           </Flex>
//               </List>
//             </DrawerBody>
//           </DrawerContent>
//         </Drawer>
//       </>
//     );
//   };

//   export default MobileSidebar;

// items: result?.reduce((acc, item) => {
//     // console.log('item', item.permissions)
//     item?.permissions?.map((item) => {
//       if (item.moduleDesc === "Announcement") {
//         const existingDashboardItem = acc.find(menuItem => menuItem.name === "Dashboard");
//         if (!existingDashboardItem) {
//           acc.push({
//             name: "Announcement",
//             link: "/announcement",
//             icon: IoNotifications,
//           });
//         }else if (item.moduleDesc === "Email") {
//             const existingDashboardItem = acc.find(menuItem => menuItem.name === "Dashboard");
//             if (!existingDashboardItem) {
//               acc.push({
//                 name: "Email",
//                 link: "/email",
//                 icon: AiTwotoneMail,
//               });
//             }
//         }
//       return null;
//     })
//     return acc;
//   }, [])

// import React from 'react';
// import { Form, Formik } from "formik";
// import { Button, FormControl, FormErrorMessage, FormLabel, Select, Flex, Input } from "@chakra-ui/react";
// import { useDispatch } from "react-redux";
// import { setFormModal } from "../redux/slices/modalSlice";
// import {uploadTimeTableSchema} from "../utils/formValidationSchema";

// const UploadTimetable = () => {
//     const dispatch = useDispatch();
//     const initialValues = {
//         examYear: '',
//         diet: '',
//         category:'',
//         type: '',
//         time: '',
//         file: '',
//     };

//     const handleSubmit = async (values) => {
//     //   console.log(values);
//       dispatch(setFormModal({ status: false, data: null }));
//     }

//   return (
//     <>
//     <Formik
//     enableReinitialize
//     initialValues={initialValues}
//     validationSchema={uploadTimeTableSchema}
//     onSubmit={(values) => handleSubmit(values)}
//     >
//     {({ errors, touched, values, handleBlur, handleChange, setFieldValue }) => (
//       <Form>
//         <FormControl mt={4} isInvalid={errors.examYear && touched.examYear}
//               color="#121212" fontFamily={'inter'}>
//             <FormLabel htmlFor='examYear'  fontSize={"16px"}>Exam Year</FormLabel>
//             <Select
//                 name="examYear"
//                 onBlur={handleBlur}
//                 onChange={handleChange}
//                 bg={'#F3F3F3'}
//                 borderRadius={"0"}
//                 focusBorderColor="#ffffff"
//                 borderColor={"#FFFFFF"}
//                 placeholder='Select Here'
//                 _hover={{ borderColor: "#FFFFFF" }}
//                 _placeholder={{ color: "#B4B1B1" }}
//                 value={values?.examYear}
//               >

//               <option value='2023'>2023</option>
//               <option  value='2024'>2024</option>

//               </Select>
//             {touched.examYear && errors.examYear && (
//               <FormErrorMessage>{errors.examYear}</FormErrorMessage>
//             )}
//         </FormControl>
//         <FormControl mt={4} isInvalid={errors.diet && touched.diet}
//               color="#121212" fontFamily={'inter'}>
//             <FormLabel htmlFor='diet'  fontSize={"16px"}>Exam Diet</FormLabel>
//             <Select
//                 name="diet"
//                 onBlur={handleBlur}
//                 onChange={handleChange}
//                 bg={'#F3F3F3'}
//                 borderRadius={"0"}
//                 focusBorderColor="#ffffff"
//                 borderColor={"#FFFFFF"}
//                 placeholder='Select Here'
//                 _hover={{ borderColor: "#FFFFFF" }}
//                 _placeholder={{ color: "#B4B1B1" }}
//                 value={values?.diet}
//               >

//               <option value='January'>January</option>
//               <option  value='March'>March</option>
//               <option  value='May'>May</option>
//               <option  value='June'>June</option>
//               <option  value='December'>December</option>

//               </Select>
//             {touched.diet && errors.diet && (
//               <FormErrorMessage>{errors.diet}</FormErrorMessage>
//             )}
//         </FormControl>
//         <FormControl mt={4} isInvalid={errors.category && touched.category}
//               color="#121212" fontFamily={'inter'}>
//             <FormLabel htmlFor='category'  fontSize={"16px"}>Exam Cetegory</FormLabel>
//             <Select
//                 name="category"
//                 onBlur={handleBlur}
//                 onChange={handleChange}
//                 bg={'#F3F3F3'}
//                 borderRadius={"0"}
//                 focusBorderColor="#ffffff"
//                 borderColor={"#FFFFFF"}
//                 placeholder='Select Here'
//                 _hover={{ borderColor: "#FFFFFF" }}
//                 _placeholder={{ color: "#B4B1B1" }}
//                 value={values?.category}
//               >

//               <option value='Pre-Professional'>Pre-Professional</option>
//               <option  value='Professional'>Professional</option>
//             </Select>
//             {touched.category && errors.category && (
//               <FormErrorMessage>{errors.category}</FormErrorMessage>
//             )}
//         </FormControl>
//         <FormControl mt={4} isInvalid={errors.type && touched.type}
//               color="#121212" fontFamily={'inter'}>
//             <FormLabel htmlFor='type'  fontSize={"16px"}>Exam Type</FormLabel>
//             <Select
//                 name="type"
//                 onBlur={handleBlur}
//                 onChange={handleChange}
//                 bg={'#F3F3F3'}
//                 borderRadius={"0"}
//                 focusBorderColor="#ffffff"
//                 borderColor={"#FFFFFF"}
//                 placeholder='Select Type'
//                 _hover={{ borderColor: "#FFFFFF" }}
//                 _placeholder={{ color: "#B4B1B1" }}
//                 value={values?.type}
//               >

//               <option value='Regular'>Regular</option>
//               <option  value='Resit'>Resit</option>
//             </Select>
//             {touched.type && errors.type && (
//               <FormErrorMessage>{errors.type}</FormErrorMessage>
//             )}
//         </FormControl>
//         <FormControl mt={4} isInvalid={errors.time && touched.time}
//             color="#121212" fontFamily={'inter'}>
//           <FormLabel htmlFor='time' fontSize={"16px"}>Exam Time</FormLabel>
//           <Input
//             placeholder="Enter Here"
//             fontSize={"small"}
//             bg={'#F3F3F3'}
//             name="time"
//             focusBorderColor="#ffffff"
//             borderRadius={'0'}
//             borderColor={"#FFFFFF"}
//             _placeholder={{ color: "#B4B1B1" }}
//             _hover={{ borderColor: "#FFFFFF" }}
//             type="time"
//             onBlur={handleBlur}
//             onChange={handleChange}
//             value={values?.time}
//           />
//           {touched.time && errors.time && (
//             <FormErrorMessage>{errors.time}</FormErrorMessage>
//           )}
//         </FormControl>
//         <FormControl mt={4} isInvalid={errors.file && touched.file}
//             color="#121212" fontFamily={'inter'}>
//           <FormLabel htmlFor='file' fontSize={"16px"}>
//             Upload File
//           </FormLabel>
//           <Input
//             type='file'
//             name="file"
//             id="file"
//             fontSize={"small"}
//             bg={'#F3F3F3'}
//             focusBorderColor="#ffffff"
//             borderRadius={'0'}
//             borderColor={"#FFFFFF"}
//             _placeholder={{ color: "#B4B1B1" }}
//             _hover={{ borderColor: "#FFFFFF" }}
//             onBlur={handleBlur}
//             onChange={(event) => {
//               setFieldValue('file', event.currentTarget.files[0]);
//             }}
//             accept="*/*"
//           />
//           {touched.file && errors.file && (
//             <FormErrorMessage>{errors.file}</FormErrorMessage>
//           )}
//         </FormControl>

//         <Flex  justifyContent={'center'} alignItems={"center"} gap={5}>
//           <Button
//             mt={10} fontSize={'14px'} fontWeight={'500'} lineHeight={'16px'}
//             width={"118px"}
//             background={"brand.primary"}
//             _hover={{ background: " " }}
//             color={"#FFFFFF"}
//             type="submit"
//             // isLoading={loading}
//             loadingText="Saving ..."
//             >
//             Upload
//             </Button>
//             <Button
//             mt={10} fontSize={'14px'} fontWeight={'500'} lineHeight={'16px'}
//             width={"118px"}
//             background={""}
//             _hover={{ background: " " }}
//             color={"#8F9BB3"}
//             onClick={() => {
//                 dispatch(setFormModal({ status: false, data: null }));
//             }}
//             loadingText="Saving ..."
//           >
//             Cancel
//           </Button>
//         </Flex>
//       </Form>
//     )}
//   </Formik>
//     </>
//   )
// }

// export default UploadTimetable;

// import React from "react";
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

// const CustomTable = ({
//   sn = true,
//   data,
//   dataKeys,
//   transformRow,
//   pageNumber,
//   pageCount,
//   title,
//   variant = true,
//   loading,
//   theadBg,
//   onClickRowAction,
// }) => {
//   let initialCount =
//     pageNumber && pageCount ? pageNumber * pageCount - pageCount : 0;

//   return (
//     <>
//       <TableContainer className="text-xs font-light">
//         <Table >
//           <Thead background={theadBg? theadBg : "#D7343914"} width={"100%"}>
//             <Tr color="#515151">
//               {sn && (
//                 <Th style={{ maxWidth: 70, paddingLeft: 15 }} color="#515151">
//                   s/n
//                 </Th>
//               )}
//               {dataKeys?.map((item, titleKey) => (
//                 <Th key={titleKey} color="#515151">
//                   {title[item]}
//                 </Th>
//               ))}
//             </Tr>
//           </Thead>
//           <Tbody>
//             {data?.length ? (
//               data?.map((row, rowIndex) => {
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
//             ) : loading ? (
//               <Tr>
//                 <Td
//                   colSpan={
//                     sn
//                       ? Object.keys(dataKeys).length + 1
//                       : Object.keys(dataKeys).length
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
//                   style={{ color: "red" }}
//                   colSpan={sn ? dataKeys?.length + 1 : dataKeys?.length}
//                 >
//                   {/* Error message or placeholder */}
//                   <DotLoader />
//                 </Td>
//               </Tr>
//             )}
//           </Tbody>
//         </Table>
//       </TableContainer>
//     </>
//   );
// };

// export default CustomTable;

// import React from 'react';
// import { Button, Text, Flex } from '@chakra-ui/react';

// const Pagination = ({ currentPage, setCurrentPage, totalPages }) => {

//   const handlePageChange = (page) => {
//     setCurrentPage(page);
//   };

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

//   const renderPageButtons = () => {
//     const buttons = [];
//     const MAX_VISIBLE_PAGES = 2;

//     if (totalPages <= MAX_VISIBLE_PAGES) {
//       for (let i = 1; i <= totalPages; i++) {
//         buttons.push(renderPageButton(i));
//       }
//     } else {
//       let startPage;
//       if (currentPage <= Math.ceil(MAX_VISIBLE_PAGES / 2)) {
//         startPage = 1;
//       } else if (currentPage > totalPages - Math.floor(MAX_VISIBLE_PAGES / 2)) {
//         startPage = totalPages - MAX_VISIBLE_PAGES + 1;
//       } else {
//         startPage = currentPage - Math.floor(MAX_VISIBLE_PAGES / 2);
//       }

//       const endPage = Math.min(startPage + MAX_VISIBLE_PAGES - 1, totalPages);

//       if (startPage > 1) {
//         buttons.push(renderPageButton(1));
//         if (startPage > 2) {
//           buttons.push(renderEllipsis());
//         }
//       }

//       for (let i = startPage; i <= endPage; i++) {
//         buttons.push(renderPageButton(i));
//       }

//       if (endPage < totalPages) {
//         if (endPage < totalPages - 1) {
//           buttons.push(renderEllipsis());
//         }
//         buttons.push(renderPageButton(totalPages));
//       }
//     }

//     return buttons;
//   };

//   const renderPageButton = (page) => (
//     <Button
//       key={page}
//       onClick={() => handlePageChange(page)}
//       isActive={currentPage === page}
//       style={{
//         color: currentPage === page ? "#FFFFFF" : "#121212",
//         backgroundColor: currentPage === page ? "#22944E" : "#FFFFFF",
//         fontWeight: "bold",
//       }}
//       size="sm"
//     >
//       {page}
//     </Button>
//   );

//   const renderEllipsis = () => (
//     <Text mx={2} fontSize="14px" fontWeight="bold">
//       ...
//     </Text>
//   );

//   return (
//     <>
//       {totalPages ? (
//         <Flex justifyContent="center" mt={[6, 12, 12]} alignItems="center" flexDirection={["column", "row", "row"]} gap={3}>
//           <Button
//             onClick={handlePreviousPage}
//             disabled={currentPage === 1}
//             bg="#F7F9FB"
//             color="#121212"
//             fontSize={["12px", "14px", "14px"]}
//             fontWeight="400"
//             _hover={{ bg: "#F7F9FB", color: "#121212" }}
//             size="sm"
//           >
//             PREV
//           </Button>
//           <Flex justifyContent="center" alignItems="center">
//             {renderPageButtons()}
//           </Flex>
//           <Button
//             onClick={handleNextPage}
//             disabled={currentPage === totalPages}
//             bg="#F7F9FB"
//             color="#121212"
//             fontSize={["12px", "14px", "14px"]}
//             fontWeight="400"
//             _hover={{ bg: "#F7F9FB", color: "#121212" }}
//             size="sm"
//           >
//             NEXT
//           </Button>
//         </Flex>
//       ) : null}
//     </>
//   );
// };

// export default Pagination;

// import { AiOutlineUser } from "react-icons/ai";
// import { MdInsertChart } from "react-icons/md";
// import { IoNotifications } from "react-icons/io5";
// import { HiMiniTicket } from "react-icons/hi2";
// import { CgFileDocument } from "react-icons/cg";
// import { RxDashboard } from "react-icons/rx";
// import { FaCalendarAlt } from "react-icons/fa";
// import { FiActivity } from "react-icons/fi";
// import { AiTwotoneMail } from "react-icons/ai";

//  const generateMenu = (result) => {
//   // console.log('result', result );
//   const menu =  [
//     {
//       heading: "MAIN MENU",
//       items: result?.reduce((acc, item) => {
//         // console.log('item', item.permissions)
//         item?.permissions?.map((item) => {
//           if(item.action === "View" && item.value === 'Granted'){
//             if (item.moduleDesc === "Dashboard") {
//               const existingDashboardItem = acc.find(menuItem => menuItem.name === "Dashboard");
//               if (!existingDashboardItem) {
//                 acc.push({
//                   name: "Dashboard",
//                   link: "/dashboard",
//                   icon: RxDashboard,
//                 });
//               }
//             }else if (item.moduleDesc === "Announcement" || item.moduleDesc === "Email") {
//               // Skip adding these items to the main menu
//               return acc;
//             }else {
//               const existingItem = acc.find(menuItem => menuItem.name === item.moduleDesc);
//               if (existingItem) {
//                 const existingResource = existingItem.submenu.find(submenuItem => submenuItem.name === item.resourceDesc);
//                 if (!existingResource) {
//                   existingItem.submenu.push({
//                     name: item.resourceDesc,
//                     link: `/${item.moduleDesc?.replace(/\s+/g, '').toLowerCase()}/${item.resourceDesc?.replace(/\s+/g, '').toLowerCase()}`
//                   });
//                 }
//               } else {
//                 let icon;
//                 switch (item.moduleDesc) {
//                   case "UserManagement":
//                   case "User Management":
//                     icon = MdInsertChart;
//                     break;
//                   case "EventManagement":
//                   case "Event Management":
//                     icon = HiMiniTicket;
//                     break;
//                   case "FeeManagement":
//                   case "Fee Management":
//                     icon = FaCalendarAlt;
//                     break;
//                   case "Approval":
//                     icon = FiActivity;
//                     break;
//                   case "DepartmentManagement":
//                   case "Department Management":
//                     icon = FaCalendarAlt;
//                     break;
//                   case "Report":
//                     icon = FaCalendarAlt;
//                     break;
//                   case "ExamSetup":
//                   case "Exam Setup":
//                     icon = CgFileDocument;
//                     break;
//                   case "MemberManagement":
//                   case "Member Management":
//                     icon = FiActivity;
//                     break;
//                   case "ApplicationApproval":
//                   case "Application Approval":
//                     icon = FiActivity;
//                     break;
//                   case "StatementofResult":
//                   case "Statement of Result":
//                     icon = CgFileDocument;
//                     break;
//                   default:
//                     icon = FaCalendarAlt;
//                 }

//                 acc.push({
//                   name: item.moduleDesc,
//                   icon: icon,
//                   submenu: [
//                     {
//                       name: item.resourceDesc,
//                       link: `/${item.moduleDesc?.replace(/\s+/g, '').toLowerCase()}/${item.resourceDesc?.replace(/\s+/g, '').toLowerCase()}`
//                     }
//                   ]
//                 });
//               }
//             }
//           }
//           return null;
//         })
//         return acc;
//       }, [])
//     },
//     {
//       heading: "OTHER MENU",
//       items: result?.reduce((acc, item) => {
//         item?.permissions?.forEach(permission => {
//           if(permission?.action === "View" && permission?.value === 'Granted'){
//             if (permission.moduleDesc === "Announcement" || permission.moduleDesc === "Email") {
//               const existingOtherItem = acc.find(menuItem => menuItem.name === permission.moduleDesc);
//               if (!existingOtherItem) {
//                 let icon;
//                 switch (permission.moduleDesc) {
//                   case "Announcement":
//                     icon = IoNotifications;
//                     break;
//                   case "Email":
//                     icon = AiTwotoneMail;
//                     break;
//                   default:
//                     icon = IoNotifications;
//                 }
//                 acc.push({
//                   name: permission.moduleDesc,
//                   icon: icon,
//                   link: `/${permission.moduleDesc?.replace(/\s+/g, '').toLowerCase()}`
//                 });
//               }
//             }
//           }
//         });
//         return acc;
//       }, []).concat({ name: "Profile", link: "/profile", icon: AiOutlineUser })
//       .concat({ name: "My Dues", link: "/mydues", icon: HiMiniTicket })
//       .concat({ name: "Exam Application", link: "/exammanagement/examapplication", icon: HiMiniTicket })
//       .concat({ name: "Change Exam Centre", link: "/exammanagement/changeexamcentre", icon: HiMiniTicket })
//       .concat({ name: "Print Exam Docket", link: "/exammanagement/printexamdocket", icon: HiMiniTicket })
//       .concat({ name: "View Exam Result", link: "/exammanagement/viewexamresult", icon: HiMiniTicket })
//       .concat({ name: "Print Admission Letter", link: "/printadmissionletter", icon: FaCalendarAlt })
//       .concat({ name: "Report", link: "/membermodulereport", icon: FaCalendarAlt })
//       // Add other items here if needed
//     },
//   ]
//   return menu;
// }

// export const menu2 =  [
//   {
//     heading: "MAIN MENU",
//     items:[
//       {
//         name: "Dashboard",
//         link: "/studentdashboard",
//         icon: RxDashboard,
//       },
//       {
//         name: "My Dues",
//         link: "/mydues",
//         icon: HiMiniTicket,
//       },
//       {
//         name: "Exam Management",
//         icon: FaCalendarAlt,
//         submenu: [
//           {
//             name: "Exam Application",
//             link: "/exammanagement/examapplication",
//           },
//           {
//             name: "Change Exam Centre",
//             link: "/exammanagement/changeexamcentre",
//           },
//           {
//             name: "Print Exam Docket",
//             link: "/exammanagement/printexamdocket",
//           },
//           {
//             name: "View Exam Result",
//             link: "/exammanagement/viewexamresult",
//           }
//         ]
//       },
//       {
//         name: "Print Admission Letter",
//         link: "/printadmissionletter",
//         icon:  CgFileDocument,
//       },
//       {
//         name: "Report",
//         link: "/membermodulereport",
//         icon: FaCalendarAlt,
//       }
//     ]
//   },
//   {
//     heading: "OTHER MENU",
//     items: [
//       { name: "Announcement", link: "/announcement", icon: IoNotifications },
//       { name: "Profile", link: "/profile", icon: AiOutlineUser },
//     ],
//   },
// ]

// export { generateMenu };

// import React, {useState} from 'react';
// import {Divider, Flex, Image, Text, Box, Button, Progress, Stepper, Step, StepIndicator, StepStatus, StepIcon, StepTitle,StepSeparator, StepNumber, useBreakpointValue} from '@chakra-ui/react';
// import logo from "../Assets/Images/icsan-logo.svg";
// import { MdOutlineArrowBack } from "react-icons/md";
// import StudtPersonalInformationAppForm from '../components/StudtPersonalInformationAppForm';
// import StudtEmploymentInformationAppForm from '../components/StudtEmploymentInformationAppForm';
// import StudtQualificationInformationAppForm from '../components/StudtQualificationInformationAppForm';
// import StudtMarriageRefereeInformationAppForm from '../components/StudtMarriageRefereeInformationAppForm';
// const StudentApplicationForm = () => {
//   const steps = [
//     { title: "Personal Information",  form: <StudtPersonalInformationAppForm />},
//     { title: "Employment Information",  form: <StudtEmploymentInformationAppForm />},
//     { title: "Qualification Information",  form: <StudtQualificationInformationAppForm />},
//     { title: "Marriage/Referee Information",  form: <StudtMarriageRefereeInformationAppForm />},
//   ];

//   const [formData, setFormData] = useState({});
//   const [activeStep, setActiveStep] = useState(0);
//   const max = steps.length - 1;
//   const progressPercent = (activeStep / max) * 100;
//   const isLastStep = activeStep === max;
//   const isFirstStep = activeStep === 0;
//   const handleNext = (data) => {
//     setFormData((prevFormData) => ({
//       ...prevFormData,
//       ...data
//     }));
//     console.log(formData);

//     if (activeStep < max) {
//       setActiveStep(activeStep + 1)
//     }
//   };
//   const handlePrevious = () => {
//     if (activeStep > 0) {
//       setActiveStep(activeStep - 1)
//     }
//   };
//   const handleCancel = () => {
//     // Implement cancel logic here
//   };
//   const handleSubmit = () => {
//     // Implement cancel logic here
//   };
//   const handleSaveRegLater = () => {
//     // Implement cancel logic here
//   };

//   const orientation = useBreakpointValue({ base: 'vertical', md: 'vertical',lg:'horizontal' });

//   return (
//     <>
//       <Flex bg={'#D734390A'} h={'100px'} alignItems={'center'} px={['30px', '40px', '40px', '50px']}>
//           <Image src={logo} alt='logo' />
//           <Text fontWeight={'400'} fontSize={'12px'} lineHeight={'18.35px'} color={'#1E1E1E'} opacity={'0.5'}>INSTITUTE OF CHATERED SECRETARIES AND ADMINISTRATORS OF NIGERIA</Text>
//       </Flex>
//       <Divider border={'2px solid #A6A6A6'} opacity={'0.2'}/>
//       <Flex alignItems={'center'} px={['30px', '40px', '40px', '50px']} py={'20px'} gap={'10px'} cursor={'pointer'}>
//           <MdOutlineArrowBack style={{ width:'20px', height:'20px'}} />
//           <Text color={'#54595F'} fontWeight={'400'} fontSize={'18px'} lineHeight={'21.09px'}>Logout</Text>
//       </Flex>
//       <Divider border={'2px solid #A6A6A6'} opacity={'0.2'}/>
//       <Flex px={['20px', '30px', '50px']} py={'20px'}>
//           <Text fontWeight={'700'} fontSize={['24px', '28px', '32px']} lineHeight={'33.6px'} color={'#121212'} fontFamily={'roboto'}>Student  Application Form</Text>
//       </Flex>
//       <Divider border={'2px solid #A6A6A6'} opacity={'0.2'}/>
//       <Box >
//         <Stepper index={activeStep} px={['30px', '40px', '40px', '50px']} py={'30px'} colorScheme='red' orientation={orientation}>
//           {steps.map((step, index) => (
//             <Step key={index} onClick={() => setActiveStep(index)} cursor={'pointer'} >
//               <StepIndicator  >
//                 <StepStatus
//                   complete={<StepIcon/>}
//                   incomplete={<StepNumber />}
//                   active={<StepNumber />}
//                 />
//               </StepIndicator>
//               <Box flexShrink='0'>
//                 <StepTitle color={activeStep === index || activeStep > index ? "#D11A2A" : "#B4B1B1"} fontSize={'16px'} fontWeight={'500'} lineHeight={'18.75px'} fontFamily={'roboto'} >{step.title}</StepTitle>
//               </Box>
//               <StepSeparator />
//             </Step>
//           ))}
//         </Stepper>
//         <Progress
//           colorScheme='red'
//           value={progressPercent}
//           height='3px'
//           width='full'
//         />
//         <Box mt={'50px'} mb={'20px'}>
//           {steps[activeStep].form}
//         </Box>
//       </Box>
//       <Box px={['30px', '40px', '40px', '50px']}>
//       {
//         isFirstStep ? (
//           <Flex flexDirection={['column', 'row', 'row']} gap={['20px', '50px', '50px']} alignItems={'center'} my={10}>
//             <Button bg={'#A6A6A6'} color={'#FFFFFF'} fontWeight={'400'} fontSize={'16px'} lineHeight={'16px'}
//               w={'200px'} textAlign={'center'} _active={{bg: '', }} _hover={{bg: '', }}
//             onClick={handleCancel}>
//               Cancel
//             </Button>
//             <Button bg={'#D11A2A'} color={'#FFFFFF'} fontWeight={'700'} fontSize={'16px'} lineHeight={'16px'}
//               w={'200px'} textAlign={'center'} _active={{bg: '', }} _hover={{bg: '', }}
//               onClick={handleNext}>
//               Next
//             </Button>
//           </Flex>
//           ): isLastStep ? (
//             <Flex flexDirection={['column', 'row', 'row']} gap={['20px', '50px', '50px']} alignItems={'center'} my={10}>
//               <Button bg={'#A6A6A6'} color={'#FFFFFF'} fontWeight={'400'} fontSize={'16px'} lineHeight={'16px'}
//                 w={'200px'} textAlign={'center'} _active={{bg: '', }} _hover={{bg: '', }}
//               onClick={handleSaveRegLater} >
//                 Save and register later
//               </Button>
//               <Button  bg={'#D11A2A'} color={'#FFFFFF'} fontWeight={'700'} fontSize={'16px'} lineHeight={'16px'}
//                 w={'200px'} textAlign={'center'} _active={{bg: '', }} _hover={{bg: '', }}
//                 onClick={handleSubmit}>
//                 Submit Registration
//               </Button>
//             </Flex>
//           ):(
//             <Flex flexDirection={['column', 'row', 'row']} gap={['20px', '50px', '50px']} alignItems={'center'} my={10}>
//               <Button bg={'#A6A6A6'} color={'#FFFFFF'} fontWeight={'400'} fontSize={'16px'} lineHeight={'16px'}
//                 w={'200px'} textAlign={'center'} _active={{bg: '', }} _hover={{bg: '', }}
//                 onClick={handlePrevious}>
//                 Back
//               </Button>
//               <Button bg={'#D11A2A'} color={'#FFFFFF'} fontWeight={'700'} fontSize={'16px'} lineHeight={'16px'}
//                 w={'200px'} textAlign={'center'} _active={{bg: '', }} _hover={{bg: '', }}
//                 onClick={handleNext}>
//                 Next
//               </Button>
//           </Flex>
//         )
//       }
//       </Box>
//     </>
//   )
// }

// export default StudentApplicationForm;

// import React from 'react';
// import { Box, Flex, Image, Text, FormControl, FormErrorMessage, FormLabel, Input, Button, Divider, Select, Grid, GridItem,  } from '@chakra-ui/react';
// import { Form, Formik } from "formik";
// import pics from "../Assets/Images/student-profile-pics.png";

// const StudtPersonalInformationAppForm = () => {

//   const formInitialValues = {
//     file: '',
//     title:'',
//     surname:'',
//     firstname:'',
//     otherName:'',
//     DOB:'',
//     gender:'',
//     telephone:'',
//     postCode:'',
//     country:'',
//     address:'',
//     email:'',
//   };

//   const handleSubmit = async (values) => {
//     // console.log(values);
//   }

//   return (
//     <Box mb={'100px'}>

//         <Formik
//           enableReinitialize
//           initialValues={formInitialValues}
//           // validationSchema={uploadResultSchema}
//           onSubmit={(values) => handleSubmit(values)}
//         >
//           {({ errors, touched, values, handleBlur, handleChange, setFieldValue }) => (
//             <Form>
//               <Flex flexDirection={'column'}  gap={3} alignItems={'flex-start'} px={['30px', '40px', '40px', '50px']} >
//                 <Text mb={2} color={'#7A7A7A'} fontSize={'16px'} fontWeight={'600'} lineHeight={'18.75px'} fontFamily={'roboto'}>Please upload a passport photo</Text>
//                 <Box h={'130px'} w={'130px'} borderRadius={'5px'} border={'2px solid #C4C4C4'} >
//                   <Image src={pics} alt='Passport Photo' h={'130px'} w={'130px'}overflow={'hidden'} objectFit={'cover'}  />
//                 </Box>
//                 <FormControl isInvalid={errors.file && touched.file} color="#121212" fontFamily={'inter'}>
//                   <Input  ml={'-18px'} type='file' name="file" id="file" fontSize={"small"} focusBorderColor="#ffffff"
//                   borderRadius={'0'} borderColor={"#FFFFFF"} _hover={{ borderColor: "#FFFFFF" }}
//                     onBlur={handleBlur}
//                     onChange={(event) => {
//                       setFieldValue('file', event.currentTarget.files[0]);
//                     }}
//                     accept="*/*"
//                   />
//                   {touched.file && errors.file && (
//                     <FormErrorMessage>{errors.file}</FormErrorMessage>
//                   )}
//                 </FormControl>

//                 <Flex flexDirection={'column'}  justifyContent={'flex-start'} alignItems={"flex-start"} gap={3} >
//                   <Button fontSize={'14px'} fontWeight={'500'} lineHeight={'16px'} width={"134px"}
//                     background={"brand.primary"} _hover={{ background: " " }} color={"#FFFFFF"}
//                     // type="submit"
//                     // isLoading={loading}
//                     loadingText="Uploading ..."
//                     >
//                     Upload
//                   </Button>
//                   <Text color={'#D11A2A'} fontWeight={'400'} fontSize={'13px'} lineHeight={'15.23px'} fontFamily={'roboto'}>picture must not be more than 100kb, only .jpg and .png files are acceptable</Text>
//                 </Flex>
//               </Flex>
//               <Divider border={'1px solid #D3D3D3'} my={10} />
//               <Box px={['30px', '40px', '40px', '50px']}>
//                 <Text color={'#121212'} fontFamily={'roboto'} fontSize={'20px'} fontWeight={'700'} lineHeight={'21px'}>Personal Information</Text>
//                 <Text mt={3} mb={5} color={'#7A7A7A'} fontFamily={'roboto'} fontSize={'16px'} fontWeight={'400'} lineHeight={'18.75px'}>Please read the notes carefully before completing this form </Text>
//                 <Grid templateColumns={["repeat(1, 1fr)", "repeat(1, 1fr)", "repeat(2, 1fr)", "repeat(3, 1fr)"]} gap={6}>
//                   <GridItem>
//                     <FormControl mt={4} isInvalid={errors.title && touched.title}
//                         color="#121212" fontFamily={'inter'}>
//                       <FormLabel htmlFor='title'  fontSize={"16px"}>Title </FormLabel>
//                       <Select
//                           name="title"
//                           onBlur={handleBlur}
//                           onChange={handleChange}
//                           bg={'#F3F3F3'}
//                           borderRadius={"8px"}
//                           focusBorderColor="#ffffff"
//                           borderColor={"#FFFFFF"}
//                           placeholder='Select Here'
//                           _hover={{ borderColor: "#FFFFFF" }}
//                           _placeholder={{ color: "#B4B1B1" }}
//                           value={values?.title}
//                         >

//                         <option value='Mr'>Mr</option>
//                         <option  value='Mrs'>Mrs</option>
//                         <option  value='Miss'>Miss</option>

//                         </Select>
//                       {touched.title && errors.title && (
//                         <FormErrorMessage>{errors.title}</FormErrorMessage>
//                       )}
//                     </FormControl>
//                   </GridItem>
//                   <GridItem>
//                     <FormControl mt={4} isInvalid={errors.surname && touched.surname} color="#121212">
//                       <FormLabel htmlFor='surname' fontSize={'16px'}>Surname</FormLabel>
//                       <Input
//                         placeholder="Enter Here"
//                         fontSize={"small"}
//                         bg={'#F3F3F3'}
//                         name="surname"
//                         focusBorderColor="#ffffff"
//                         borderRadius={'8px'}
//                         borderColor={"#FFFFFF"}
//                         _placeholder={{ color: "#B4B1B1" }}
//                         _hover={{ borderColor: "#FFFFFF" }}
//                         type="text"
//                         onBlur={handleBlur}
//                         onChange={handleChange}
//                         value={values?.surname}
//                       />
//                       {touched.surname && errors.surname && (
//                         <FormErrorMessage>{errors.surname}</FormErrorMessage>
//                       )}
//                     </FormControl>
//                   </GridItem>
//                   <GridItem>
//                     <FormControl mt={4} isInvalid={errors.firstname && touched.firstname} color="#121212">
//                     <FormLabel htmlFor='firstname' fontSize={'16px'}>Firstname</FormLabel>
//                     <Input
//                       placeholder="Enter Here"
//                       fontSize={"small"}
//                       bg={'#F3F3F3'}
//                       name="firstname"
//                       focusBorderColor="#ffffff"
//                       borderRadius={'8px'}
//                       borderColor={"#FFFFFF"}
//                       _placeholder={{ color: "#B4B1B1" }}
//                       _hover={{ borderColor: "#FFFFFF" }}
//                       type="text"
//                       onBlur={handleBlur}
//                       onChange={handleChange}
//                       value={values?.firstname}
//                     />
//                     {touched.firstname && errors.firstname && (
//                       <FormErrorMessage>{errors.firstname}</FormErrorMessage>
//                     )}
//                     </FormControl>
//                   </GridItem>
//                   <GridItem>
//                     <FormControl mt={4} isInvalid={errors.otherName && touched.otherName} color="#121212">
//                     <FormLabel htmlFor='otherName' fontSize={'16px'}>Other Name</FormLabel>
//                     <Input
//                       placeholder="Enter Here"
//                       fontSize={"small"}
//                       bg={'#F3F3F3'}
//                       name="otherName"
//                       focusBorderColor="#ffffff"
//                       borderRadius={'8px'}
//                       borderColor={"#FFFFFF"}
//                       _placeholder={{ color: "#B4B1B1" }}
//                       _hover={{ borderColor: "#FFFFFF" }}
//                       type="text"
//                       onBlur={handleBlur}
//                       onChange={handleChange}
//                       value={values?.otherName}
//                     />
//                     {touched.otherName && errors.otherName && (
//                       <FormErrorMessage>{errors.otherName}</FormErrorMessage>
//                     )}
//                     </FormControl>
//                   </GridItem>
//                   <GridItem>
//                     <FormControl mt={4} isInvalid={errors.DOB && touched.DOB}
//                       color="#121212" fontFamily={'inter'}>
//                       <FormLabel htmlFor='DOB' fontSize={"16px"}>Date of Birth</FormLabel>
//                       <Input
//                         type="date"
//                         placeholder="Pick a Date"
//                         borderRadius={"8px"}
//                         fontSize={"small"}
//                         bg={'#F3F3F3'}
//                         name="DOB"
//                         focusBorderColor="#ffffff"
//                         borderColor={"#FFFFFF"}
//                         _hover={{ borderColor: "#FFFFFF" }}
//                         _placeholder={{ color: "#B4B1B1" }}
//                         onBlur={handleBlur}
//                         onChange={handleChange}
//                         value={values?.DOB}
//                       />
//                       {touched.DOB && errors.DOB && (
//                           <FormErrorMessage>{errors.DOB}</FormErrorMessage>
//                       )}
//                     </FormControl>
//                   </GridItem>
//                   <GridItem>
//                     <FormControl mt={4} isInvalid={errors.gender && touched.gender}
//                         color="#121212" fontFamily={'inter'}>
//                       <FormLabel htmlFor='gender'  fontSize={"16px"}>Gender </FormLabel>
//                       <Select
//                           name="gender"
//                           onBlur={handleBlur}
//                           onChange={handleChange}
//                           bg={'#F3F3F3'}
//                           borderRadius={"8px"}
//                           focusBorderColor="#ffffff"
//                           borderColor={"#FFFFFF"}
//                           placeholder='Select Here'
//                           _hover={{ borderColor: "#FFFFFF" }}
//                           _placeholder={{ color: "#B4B1B1" }}
//                           value={values?.gender}
//                         >

//                         <option value='male'>Male</option>
//                         <option  value='female'>Female</option>
//                         </Select>
//                       {touched.gender && errors.gender && (
//                         <FormErrorMessage>{errors.gender}</FormErrorMessage>
//                       )}
//                     </FormControl>
//                   </GridItem>
//                   <GridItem>
//                     <FormControl mt={4} isInvalid={errors.telephone && touched.telephone} color="#121212">
//                     <FormLabel htmlFor='telephone' fontSize={'16px'}>Telephone Number</FormLabel>
//                     <Input
//                       placeholder="Enter Here"
//                       fontSize={"small"}
//                       bg={'#F3F3F3'}
//                       name="telephone"
//                       focusBorderColor="#ffffff"
//                       borderRadius={'8px'}
//                       borderColor={"#FFFFFF"}
//                       _placeholder={{ color: "#B4B1B1" }}
//                       _hover={{ borderColor: "#FFFFFF" }}
//                       type="number"
//                       onBlur={handleBlur}
//                       onChange={handleChange}
//                       value={values?.telephone}
//                     />
//                     {touched.telephone && errors.telephone && (
//                       <FormErrorMessage>{errors.telephone}</FormErrorMessage>
//                     )}
//                     </FormControl>
//                   </GridItem>
//                   <GridItem>
//                     <FormControl mt={4} isInvalid={errors.postCode && touched.postCode} color="#121212">
//                       <FormLabel htmlFor='postCode' fontSize={'16px'}>Post Code</FormLabel>
//                       <Input
//                         placeholder="Enter Here"
//                         fontSize={"small"}
//                         bg={'#F3F3F3'}
//                         name="postCode"
//                         focusBorderColor="#ffffff"
//                         borderRadius={'8px'}
//                         borderColor={"#FFFFFF"}
//                         _placeholder={{ color: "#B4B1B1" }}
//                         _hover={{ borderColor: "#FFFFFF" }}
//                         type="number"
//                         onBlur={handleBlur}
//                         onChange={handleChange}
//                         value={values?.postCode}
//                       />
//                       {touched.postCode && errors.postCode && (
//                         <FormErrorMessage>{errors.postCode}</FormErrorMessage>
//                       )}
//                     </FormControl>
//                   </GridItem>
//                   <GridItem>
//                     <FormControl mt={4} isInvalid={errors.Country && touched.Country}
//                         color="#121212" fontFamily={'inter'}>
//                       <FormLabel htmlFor='country'  fontSize={"16px"}>Country</FormLabel>
//                       <Select
//                           name="Country"
//                           onBlur={handleBlur}
//                           onChange={handleChange}
//                           bg={'#F3F3F3'}
//                           borderRadius={"8px"}
//                           focusBorderColor="#ffffff"
//                           borderColor={"#FFFFFF"}
//                           placeholder='Select Here'
//                           _hover={{ borderColor: "#FFFFFF" }}
//                           _placeholder={{ color: "#B4B1B1" }}
//                           value={values?.Country}
//                         >

//                         <option value='nigeria'>NIGERIA</option>
//                         <option  value='ghana'>Ghana</option>
//                         </Select>
//                       {touched.Country && errors.Country && (
//                         <FormErrorMessage>{errors.Country}</FormErrorMessage>
//                       )}
//                     </FormControl>
//                   </GridItem>
//                   <GridItem >
//                     <FormControl mt={4} isInvalid={errors.email && touched.email} color="#121212">
//                     <FormLabel htmlFor='email' fontSize={'16px'}>Email Address</FormLabel>
//                     <Input
//                       placeholder="Enter Here"
//                       fontSize={"small"}
//                       bg={'#F3F3F3'}
//                       name="email"
//                       focusBorderColor="#ffffff"
//                       borderRadius={'8px'}
//                       borderColor={"#FFFFFF"}
//                       _placeholder={{ color: "#B4B1B1" }}
//                       _hover={{ borderColor: "#FFFFFF" }}
//                       type="email"
//                       onBlur={handleBlur}
//                       onChange={handleChange}
//                       value={values?.email}
//                     />
//                     {touched.email && errors.email && (
//                       <FormErrorMessage>{errors.email}</FormErrorMessage>
//                     )}
//                     </FormControl>
//                   </GridItem>
//                   <GridItem colSpan={[ 1, 1,2]}>
//                     <FormControl mt={4} isInvalid={errors.address && touched.address} color="#121212">
//                     <FormLabel htmlFor='address' fontSize={'16px'}>Home Address</FormLabel>
//                     <Input
//                       placeholder="Enter Here"
//                       fontSize={"small"}
//                       bg={'#F3F3F3'}
//                       name="address"
//                       focusBorderColor="#ffffff"
//                       borderRadius={'8px'}
//                       borderColor={"#FFFFFF"}
//                       _placeholder={{ color: "#B4B1B1" }}
//                       _hover={{ borderColor: "#FFFFFF" }}
//                       type="text"
//                       onBlur={handleBlur}
//                       onChange={handleChange}
//                       value={values?.address}
//                     />
//                     {touched.address && errors.address && (
//                       <FormErrorMessage>{errors.address}</FormErrorMessage>
//                     )}
//                     </FormControl>
//                   </GridItem>

//                 </Grid>
//               </Box>

//               {/* <Flex  justifyContent={'center'} alignItems={"center"} gap={5}>
//                 <Button
//                   mt={10} fontSize={'14px'} fontWeight={'500'} lineHeight={'16px'}
//                   width={"118px"}
//                   background={"brand.primary"}
//                   _hover={{ background: " " }}
//                   color={"#FFFFFF"}
//                   type="submit"
//                   // isLoading={loading}
//                   loadingText="Saving ..."
//                   >
//                   Upload
//                   </Button>
//               </Flex> */}
//             </Form>
//           )}
//         </Formik>
//       </Box>
//   )
// }

// export default StudtPersonalInformationAppForm

// import React from 'react';
// import { Form, Formik } from "formik";
// import {Box,Checkbox, FormControl, FormLabel, Grid, GridItem, Input, Select, Text,FormErrorMessage, Flex } from '@chakra-ui/react';

// const StudtEmploymentInformationAppForm = () => {
//   const formInitialValues = {
//     jobTitle:'',
//     department:'',
//     employerName:'',
//     employerPostCode:'',
//     employerAddress:'',
//     businessPhone:'',
//     businessEmail:'',
//     businesscountry:'',
//   };
//   const handleSubmit = async (values) => {
//     //   console.log(values);
//   }

//   return (
//     <Box px={['30px', '40px', '40px', '50px']}>
//         <Text color={'#121212'} fontFamily={'roboto'} fontSize={'20px'} fontWeight={'700'} lineHeight={'21px'}>Employment Information</Text>
//         <Text mt={3} mb={5} color={'#7A7A7A'} fontFamily={'roboto'} fontSize={'16px'} fontWeight={'400'} lineHeight={'18.75px'}>Please read the notes carefully before completing this form </Text>
//         <Formik
//           enableReinitialize
//           initialValues={formInitialValues}
//           // validationSchema={uploadResultSchema}
//           onSubmit={(values) => handleSubmit(values)}
//         >
//           {({ errors, touched, values, handleBlur, handleChange, setFieldValue }) => (
//             <Form>
//               <Grid templateColumns={["repeat(1, 1fr)", "repeat(1, 1fr)", "repeat(2, 1fr)", "repeat(3, 1fr)"]} gap={6}>
//                 <GridItem>
//                   <FormControl mt={4} isInvalid={errors.jobTitle && touched.jobTitle} color="#121212">
//                     <FormLabel htmlFor='jobTitle' fontSize={'16px'}>Job Title</FormLabel>
//                     <Input
//                       placeholder="Enter Here"
//                       fontSize={"small"}
//                       bg={'#F3F3F3'}
//                       name="jobTitle"
//                       focusBorderColor="#ffffff"
//                       borderRadius={'8px'}
//                       borderColor={"#FFFFFF"}
//                       _placeholder={{ color: "#B4B1B1" }}
//                       _hover={{ borderColor: "#FFFFFF" }}
//                       type="text"
//                       onBlur={handleBlur}
//                       onChange={handleChange}
//                       value={values?.jobTitle}
//                     />
//                     {touched.jobTitle && errors.jobTitle && (
//                       <FormErrorMessage>{errors.jobTitle}</FormErrorMessage>
//                     )}
//                   </FormControl>
//                 </GridItem>
//                 <GridItem>
//                   <FormControl mt={4} isInvalid={errors.department && touched.department} color="#121212">
//                     <FormLabel htmlFor='department' fontSize={'16px'}>Department</FormLabel>
//                     <Input
//                       placeholder="Enter Here"
//                       fontSize={"small"}
//                       bg={'#F3F3F3'}
//                       name="department"
//                       focusBorderColor="#ffffff"
//                       borderRadius={'8px'}
//                       borderColor={"#FFFFFF"}
//                       _placeholder={{ color: "#B4B1B1" }}
//                       _hover={{ borderColor: "#FFFFFF" }}
//                       type="text"
//                       onBlur={handleBlur}
//                       onChange={handleChange}
//                       value={values?.department}
//                     />
//                     {touched.department && errors.department && (
//                       <FormErrorMessage>{errors.department}</FormErrorMessage>
//                     )}
//                   </FormControl>
//                 </GridItem>
//                 <GridItem>
//                   <FormControl mt={4} isInvalid={errors.employerName && touched.employerName} color="#121212">
//                   <FormLabel htmlFor='employerName' fontSize={'16px'}>Employer Name</FormLabel>
//                   <Input
//                     placeholder="Enter Here"
//                     fontSize={"small"}
//                     bg={'#F3F3F3'}
//                     name="employerName"
//                     focusBorderColor="#ffffff"
//                     borderRadius={'8px'}
//                     borderColor={"#FFFFFF"}
//                     _placeholder={{ color: "#B4B1B1" }}
//                     _hover={{ borderColor: "#FFFFFF" }}
//                     type="text"
//                     onBlur={handleBlur}
//                     onChange={handleChange}
//                     value={values?.employerName}
//                   />
//                   {touched.employerName && errors.employerName && (
//                     <FormErrorMessage>{errors.employerName}</FormErrorMessage>
//                   )}
//                   </FormControl>
//                 </GridItem>
//                 <GridItem>
//                   <FormControl mt={4} isInvalid={errors.employerPostCode && touched.employerPostCode} color="#121212">
//                   <FormLabel htmlFor='employerPostCode' fontSize={'16px'}>Employer Post Code</FormLabel>
//                   <Input
//                     placeholder="Enter Here"
//                     fontSize={"small"}
//                     bg={'#F3F3F3'}
//                     name="employerPostCode"
//                     focusBorderColor="#ffffff"
//                     borderRadius={'8px'}
//                     borderColor={"#FFFFFF"}
//                     _placeholder={{ color: "#B4B1B1" }}
//                     _hover={{ borderColor: "#FFFFFF" }}
//                     type="text"
//                     onBlur={handleBlur}
//                     onChange={handleChange}
//                     value={values?.employerPostCode}
//                   />
//                   {touched.employerPostCode && errors.employerPostCode && (
//                     <FormErrorMessage>{errors.employerPostCode}</FormErrorMessage>
//                   )}
//                   </FormControl>
//                 </GridItem>
//                 <GridItem colSpan={[ 1, 1,2]}>
//                   <FormControl mt={4} isInvalid={errors.employerAddress && touched.employerAddress} color="#121212">
//                     <FormLabel htmlFor='employerAddress' fontSize={'16px'}>Employer Address</FormLabel>
//                     <Input
//                       placeholder="Enter Here"
//                       fontSize={"small"}
//                       bg={'#F3F3F3'}
//                       name="employerAddress"
//                       focusBorderColor="#ffffff"
//                       borderRadius={'8px'}
//                       borderColor={"#FFFFFF"}
//                       _placeholder={{ color: "#B4B1B1" }}
//                       _hover={{ borderColor: "#FFFFFF" }}
//                       type="text"
//                       onBlur={handleBlur}
//                       onChange={handleChange}
//                       value={values?.employerAddress}
//                     />
//                     {touched.employerAddress && errors.employerAddress && (
//                       <FormErrorMessage>{errors.employerAddress}</FormErrorMessage>
//                     )}
//                   </FormControl>
//                 </GridItem>
//                 <GridItem>
//                   <FormControl mt={4} isInvalid={errors.businessPhone && touched.businessPhone} color="#121212">
//                     <FormLabel htmlFor='businessPhone' fontSize={'16px'}>Business Phone</FormLabel>
//                     <Input
//                       placeholder="Enter Here"
//                       fontSize={"small"}
//                       bg={'#F3F3F3'}
//                       name="businessPhone"
//                       focusBorderColor="#ffffff"
//                       borderRadius={'8px'}
//                       borderColor={"#FFFFFF"}
//                       _placeholder={{ color: "#B4B1B1" }}
//                       _hover={{ borderColor: "#FFFFFF" }}
//                       type="number"
//                       onBlur={handleBlur}
//                       onChange={handleChange}
//                       value={values?.businessPhone}
//                     />
//                     {touched.businessPhone && errors.businessPhone && (
//                       <FormErrorMessage>{errors.businessPhone}</FormErrorMessage>
//                     )}
//                   </FormControl>
//                 </GridItem>
//                 <GridItem >
//                   <FormControl mt={4} isInvalid={errors.businessEmail && touched.businessEmail} color="#121212">
//                   <FormLabel htmlFor='businessEmail' fontSize={'16px'}>Business Email Address</FormLabel>
//                   <Input
//                     placeholder="Enter Here"
//                     fontSize={"small"}
//                     bg={'#F3F3F3'}
//                     name="businessEmail"
//                     focusBorderColor="#ffffff"
//                     borderRadius={'8px'}
//                     borderColor={"#FFFFFF"}
//                     _placeholder={{ color: "#B4B1B1" }}
//                     _hover={{ borderColor: "#FFFFFF" }}
//                     type="email"
//                     onBlur={handleBlur}
//                     onChange={handleChange}
//                     value={values?.businessEmail}
//                   />
//                   {touched.businessEmail && errors.businessEmail && (
//                     <FormErrorMessage>{errors.businessEmail}</FormErrorMessage>
//                   )}
//                   </FormControl>
//                 </GridItem>
//                 <GridItem>
//                   <FormControl mt={4} isInvalid={errors.businesscountry && touched.businesscountry}
//                       color="#121212" fontFamily={'inter'}>
//                     <FormLabel htmlFor='businesscountry'  fontSize={"16px"}>Country</FormLabel>
//                     <Select
//                         name="businesscountry"
//                         onBlur={handleBlur}
//                         onChange={handleChange}
//                         bg={'#F3F3F3'}
//                         borderRadius={"8px"}
//                         focusBorderColor="#ffffff"
//                         borderColor={"#FFFFFF"}
//                         placeholder='Select Here'
//                         _hover={{ borderColor: "#FFFFFF" }}
//                         _placeholder={{ color: "#B4B1B1" }}
//                         value={values?.businesscountry}
//                       >

//                       <option value='nigeria'>NIGERIA</option>
//                       <option  value='ghana'>Ghana</option>
//                       </Select>
//                     {touched.businesscountry && errors.businesscountry && (
//                       <FormErrorMessage>{errors.businesscountry}</FormErrorMessage>
//                     )}
//                   </FormControl>
//                 </GridItem>
//               </Grid>

//               {/* <Flex  justifyContent={'center'} alignItems={"center"} gap={5}>
//                 <Button
//                   mt={10} fontSize={'14px'} fontWeight={'500'} lineHeight={'16px'}
//                   width={"118px"}
//                   background={"brand.primary"}
//                   _hover={{ background: " " }}
//                   color={"#FFFFFF"}
//                   type="submit"
//                   // isLoading={loading}
//                   loadingText="Saving ..."
//                   >
//                   Upload
//                   </Button>
//               </Flex> */}
//             </Form>
//           )}
//         </Formik>
//         <Flex flexDirection={"column"}  gap={2} mt={10} mb={5} fontWeight={'400'} fontSize={'16px'} lineHeight={'18.75px'} fontFamily={'roboto'}>
//           <Text >PLEASE INDICATE WHICH ADDRESS WE SHOULD USE FOR COMMUNICATION (PLEASE TICK ONE)</Text>
//           <Flex alignItems={"center"} gap={5} my={3}>
//             <Checkbox colorScheme='green' >
//               Home
//             </Checkbox>
//             <Checkbox colorScheme='green' >
//               Business
//             </Checkbox>
//           </Flex>
//         </Flex>
//       </Box>
//   )
// }

// export default StudtEmploymentInformationAppForm;

// import React from 'react';
// import { Box, Flex, Text, FormControl, FormErrorMessage, FormLabel, Input, Divider, Select, List, ListItem, ListIcon, Grid, GridItem, Button } from '@chakra-ui/react';
// import { Form, Formik } from "formik";
// import { TbPointFilled } from "react-icons/tb";

// const StudtQualificationInformationAppForm = () => {
//   const initialValues = {
//     qualificationType: "",
//     exemptionType: "",
//     course: "",
//     schoolAttended: "",
//     levelAttained: "",
//     file: '',
//   };

//   const handleQualificationType = async (values) => {
//     // console.log(values);
//   };

//   const listData = [
//     {description: 'Please detail below the qualifications on which you are basing your application to enter the Professional Programme'},
//     {description: 'Please attach authenticated copies of the certificates which form the basis of your claim.'},
//     {description: 'For married female applicants, please attach evidence of change of name'},
//     {description: 'Maximum size for uploaded certificate is 500KB.'},
//   ]

//   return (
//     <Box >

//         <Formik
//           enableReinitialize
//           initialValues={initialValues}
//           // validationSchema={}
//           onSubmit={(values) => handleQualificationType(values)}
//           >
//           {({ errors, touched, values, handleBlur, handleChange, setFieldValue }) => (
//             <Form style={{ width: "100%" }}>
//               <Box px={['30px', '40px', '40px', '50px']}>
//                 <Text color={'#121212'} fontFamily={'roboto'} fontSize={'20px'} fontWeight={'700'} lineHeight={'21px'}>Qualification Information</Text>
//                 <Text mt={3} mb={5} color={'#7A7A7A'} fontFamily={'roboto'} fontSize={'16px'} fontWeight={'400'} lineHeight={'18.75px'}>Please Note that related degrees includes B.sc / HND (Law ,Accounting, Finance , ACA, ACCA,CIMA, and CIBN)</Text>
//                 <Flex flexDirection={["column", "column", "row", "row"]} alignItems={'center'} gap={5} >
//                   <FormControl mt={4} isInvalid={errors.qualificationType && touched.qualificationType} width={["100%", "100%", "60%", "70%"]}
//                       color="#121212" fontFamily={'inter'} >
//                     <FormLabel htmlFor='qualificationType' fontSize={"16px"}>Entry Qualification Type</FormLabel>
//                       <Select
//                           name="qualificationType"
//                           onBlur={handleBlur}
//                           onChange={handleChange}
//                           bg={'#F3F3F3'}
//                           borderRadius={"8px"}
//                           focusBorderColor="#ffffff"
//                           borderColor={"#FFFFFF"}
//                           placeholder='Select Here'
//                           _hover={{ borderColor: "#FFFFFF" }}
//                           _placeholder={{ color: "#B4B1B1" }}
//                           value={values?.qualificationType}
//                         >

//                         <option value='Bachelor'>Bachelor</option>
//                         <option value='Masters'>Masters</option>
//                         <option value='HND'>HND</option>
//                         <option value='OND'>OND</option>
//                       </Select>
//                     {touched.qualificationType && errors.qualificationType && (
//                       <FormErrorMessage>{errors.qualificationType}</FormErrorMessage>
//                     )}
//                   </FormControl>
//                   <FormControl mt={4} isInvalid={errors.exemptionType && touched.exemptionType} color="#121212" width={["100%", "100%", "40%", "30%"]}>
//                     <FormLabel htmlFor='exemptionType' fontSize={'16px'}>Applicable Exemption Type</FormLabel>
//                     <Input
//                       placeholder="Enter Here"
//                       fontSize={"small"}
//                       bg={'#F3F3F3'}
//                       name="exemptionType"
//                       focusBorderColor="#ffffff"
//                       borderRadius={'8px'}
//                       borderColor={"#FFFFFF"}
//                       _placeholder={{ color: "#B4B1B1" }}
//                       _hover={{ borderColor: "#FFFFFF" }}
//                       type="text"
//                       onBlur={handleBlur}
//                       onChange={handleChange}
//                       value={values?.exemptionType}
//                     />
//                     {touched.exemptionType && errors.exemptionType && (
//                       <FormErrorMessage>{errors.exemptionType}</FormErrorMessage>
//                     )}
//                   </FormControl>
//                 </Flex>
//               </Box>
//               <Divider border={'1px solid #D3D3D3'} my={10} />
//               <Box px={['30px', '40px', '40px', '50px']}>
//                 <List  spacing={3}>
//                 {
//                   listData?.map((item, index) => (
//                     <ListItem key={index} color={'#7A7A7A'} fontFamily={'roboto'} fontSize={'16px'} fontWeight={'400'} lineHeight={'18.75px'}>
//                       <ListIcon as={TbPointFilled} color="#D11A2A" />
//                       {item?.description}
//                     </ListItem>
//                   ))
//                 }
//                 </List>
//                 <Grid my={10} templateColumns={["repeat(1, 1fr)", "repeat(1, 1fr)", "repeat(2, 1fr)", "repeat(3, 1fr)"]} gap={6}>
//                   <GridItem>
//                     <FormControl mt={4} isInvalid={errors.course && touched.course}
//                         color="#121212" fontFamily={'inter'}>
//                       <FormLabel htmlFor='course'  fontSize={"16px"}>Course</FormLabel>
//                       <Select
//                           name="course"
//                           onBlur={handleBlur}
//                           onChange={handleChange}
//                           bg={'#F3F3F3'}
//                           borderRadius={"8px"}
//                           focusBorderColor="#ffffff"
//                           borderColor={"#FFFFFF"}
//                           placeholder='Select Here'
//                           _hover={{ borderColor: "#FFFFFF" }}
//                           _placeholder={{ color: "#B4B1B1" }}
//                           value={values?.course}
//                         >

//                         <option value='Business'>Business</option>
//                         <option  value='Accounting'>Accounting</option>
//                         </Select>
//                       {touched.course && errors.course && (
//                         <FormErrorMessage>{errors.course}</FormErrorMessage>
//                       )}
//                     </FormControl>
//                   </GridItem>
//                   <GridItem>
//                     <FormControl mt={4} isInvalid={errors.schoolAttended && touched.schoolAttended} color="#121212">
//                     <FormLabel htmlFor='schoolAttended' fontSize={'16px'}>School Attended</FormLabel>
//                     <Input
//                       placeholder="Enter Here"
//                       fontSize={"small"}
//                       bg={'#F3F3F3'}
//                       name="schoolAttended"
//                       focusBorderColor="#ffffff"
//                       borderRadius={'8px'}
//                       borderColor={"#FFFFFF"}
//                       _placeholder={{ color: "#B4B1B1" }}
//                       _hover={{ borderColor: "#FFFFFF" }}
//                       type="text"
//                       onBlur={handleBlur}
//                       onChange={handleChange}
//                       value={values?.schoolAttended}
//                     />
//                     {touched.schoolAttended && errors.schoolAttended && (
//                       <FormErrorMessage>{errors.schoolAttended}</FormErrorMessage>
//                     )}
//                     </FormControl>
//                   </GridItem>
//                   <GridItem>
//                     <FormControl mt={4} isInvalid={errors.levelAttained && touched.levelAttained}
//                         color="#121212" fontFamily={'inter'}>
//                       <FormLabel htmlFor='levelAttained'  fontSize={"16px"}>Level Attained</FormLabel>
//                       <Select
//                           name="levelAttained"
//                           onBlur={handleBlur}
//                           onChange={handleChange}
//                           bg={'#F3F3F3'}
//                           borderRadius={"8px"}
//                           focusBorderColor="#ffffff"
//                           borderColor={"#FFFFFF"}
//                           placeholder='Select Here'
//                           _hover={{ borderColor: "#FFFFFF" }}
//                           _placeholder={{ color: "#B4B1B1" }}
//                           value={values?.levelAttained}
//                         >

//                         <option value='Masters'>Masters</option>
//                         <option  value='Degree'>Degree</option>
//                         </Select>
//                       {touched.levelAttained && errors.levelAttained && (
//                         <FormErrorMessage>{errors.levelAttained}</FormErrorMessage>
//                       )}
//                     </FormControl>
//                   </GridItem>
//                 </Grid>
//                 <Text mb={4} fontFamily={'roboto'} fontSize={'16px'} fontWeight={'400'} lineHeight={'18.75px'} >Certificate Obtained</Text>
//                 <FormControl isInvalid={errors.file && touched.file} color="#121212" fontFamily={'inter'}>
//                   <Input  ml={'-18px'} type='file' name="file" id="file" fontSize={"small"} focusBorderColor="#ffffff"
//                   borderRadius={'0'} borderColor={"#FFFFFF"} _hover={{ borderColor: "#FFFFFF" }}
//                     onBlur={handleBlur}
//                     onChange={(event) => {
//                       setFieldValue('file', event.currentTarget.files[0]);
//                     }}
//                     accept=".pdf, .jpg, .jpeg, .png"
//                   />
//                   {touched.file && errors.file && (
//                     <FormErrorMessage>{errors.file}</FormErrorMessage>
//                   )}
//                 </FormControl>
//                 <Flex flexDirection={'column'}  justifyContent={'flex-start'} alignItems={"flex-start"} gap={3} >
//                   <Button mt={2} fontSize={'14px'} fontWeight={'500'} lineHeight={'16px'} width={"134px"}
//                     background={"brand.primary"} _hover={{ background: " " }} color={"#FFFFFF"}
//                     type="submit"
//                     // isLoading={loading}
//                     loadingText="Uploading ..."
//                     >
//                     Add Certificate
//                   </Button>
//                   <Text color={'#D11A2A'} fontWeight={'400'} fontSize={'13px'} lineHeight={'15.23px'} fontFamily={'roboto'}>Maximum size for uploaded certificate is 500KB.Acceptable formats are JPG,PNG and PDF</Text>
//                 </Flex>
//               </Box>
//             </Form>
//           )}
//         </Formik>
//       </Box>
//   )
// }

// export default StudtQualificationInformationAppForm;

// import React from 'react';
// import { Box, Flex, Text, FormControl, FormErrorMessage, FormLabel, Input, Divider, Select, Grid, GridItem, Button , Checkbox} from '@chakra-ui/react';
// import { Form, Formik } from "formik";

// const StudtMarriageRefereeInformationAppForm = () => {

//   const initialValues = {
//     maritalStatus: '',
//     file: '',
//     RefFullName:'',
//     RefMembershipNumber:'',
//     occupation:'',
//     RefPhoneNumber:'',
//     RefEmailAddress:'',
//     refereeQualifications:'',
//   };

//   const handleMarariageStatus = async (values) => {
//     // console.log(values);
//   };

//   return (
//     <Box>
//       <Formik
//         enableReinitialize
//         initialValues={initialValues}
//         // validationSchema={}
//         onSubmit={(values) => handleMarariageStatus(values)}
//         >
//         {({ errors, touched, values, handleBlur, handleChange, setFieldValue }) => (
//           <Form style={{ width: "100%" }}>
//             <Box px={['30px', '40px', '40px', '50px']}>
//               <Text color={'#121212'} fontFamily={'roboto'} fontSize={'20px'} fontWeight={'700'} lineHeight={'21px'}>Marriage Information</Text>
//               <Text mt={3} mb={5} color={'#7A7A7A'} fontFamily={'roboto'} fontSize={'16px'} fontWeight={'400'} lineHeight={'18.75px'}>Marriage Cerficate Upload if applicable.allowed(JPEG,PDF,PNG.OF 500KB MAX)</Text>
//               <Flex flexDirection={["column", "column", "row", "row"]} gap={5} >
//                 <FormControl mt={4} isInvalid={errors.maritalStatus && touched.maritalStatus} width={["100%", "100%", "60%", "70%"]}
//                     color="#121212" fontFamily={'inter'} >
//                   <FormLabel htmlFor='maritalStatus' fontSize={"16px"}>Marital Status</FormLabel>
//                     <Select
//                         name="maritalStatus"
//                         onBlur={handleBlur}
//                         onChange={handleChange}
//                         bg={'#F3F3F3'}
//                         borderRadius={"8px"}
//                         focusBorderColor="#ffffff"
//                         borderColor={"#FFFFFF"}
//                         placeholder='Select Here'
//                         _hover={{ borderColor: "#FFFFFF" }}
//                         _placeholder={{ color: "#B4B1B1" }}
//                         value={values?.maritalStatus}
//                       >

//                       <option value='Bachelor'>Bachelor</option>
//                       <option value='Masters'>Masters</option>
//                       <option value='HND'>HND</option>
//                       <option value='OND'>OND</option>
//                     </Select>
//                   {touched.maritalStatus && errors.maritalStatus && (
//                     <FormErrorMessage>{errors.maritalStatus}</FormErrorMessage>
//                   )}
//                 </FormControl>
//                 <Flex flexDirection={"column"} gap={3}  width={["100%", "100%", "40%", "30%"]} >
//                   <FormControl mt={4} isInvalid={errors.file && touched.file} color="#121212" fontFamily={'inter'}>
//                     <FormLabel htmlFor='qualificationType' fontSize={"16px"}>Marriage Certificate</FormLabel>
//                     <Input type='file' name="file" id="file" fontSize={"small"} focusBorderColor="#ffffff"
//                     borderRadius={'0'} borderColor={"#FFFFFF"} _hover={{ borderColor: "#FFFFFF" }}
//                       onBlur={handleBlur}
//                       onChange={(event) => {
//                         setFieldValue('file', event.currentTarget.files[0]);
//                       }}
//                       accept=".pdf, .jpg, .jpeg, .png"
//                     />
//                     {touched.file && errors.file && (
//                       <FormErrorMessage>{errors.file}</FormErrorMessage>
//                     )}
//                   </FormControl>
//                   <Button mt={2} fontSize={'14px'} fontWeight={'500'} lineHeight={'16px'} width={"134px"}
//                     background={"brand.primary"} _hover={{ background: " " }} color={"#FFFFFF"}
//                     type="submit"
//                     // isLoading={loading}
//                     loadingText="Uploading ..."
//                     >
//                     Add Certificate
//                   </Button>
//                 </Flex>
//               </Flex>
//             </Box>
//             <Divider border={'1px solid #D3D3D3'} my={10} />
//             <Box px={['30px', '40px', '40px', '50px']}>
//               <Text color={'#121212'} fontFamily={'roboto'} fontSize={'20px'} fontWeight={'700'} lineHeight={'21px'}>Referee Information</Text>
//               <Text mt={3} mb={5} color={'#7A7A7A'} fontFamily={'roboto'} fontSize={'16px'} fontWeight={'400'} lineHeight={'18.75px'}>Referee Details Note:Applicant Referee must not necessarily be a member of Icsan</Text>
//               <Grid mb={5} templateColumns={["repeat(1, 1fr)", "repeat(1, 1fr)", "repeat(2, 1fr)", "repeat(3, 1fr)"]} gap={6}>
//                 <GridItem>
//                   <FormControl mt={4} isInvalid={errors.RefFullName && touched.RefFullName} color="#121212">
//                     <FormLabel htmlFor='RefFullName' fontSize={'16px'}>Referee Full Name <span style={{ color: "#D11A2A" }}>*</span></FormLabel>
//                     <Input
//                       placeholder="Enter Here"
//                       fontSize={"small"}
//                       bg={'#F3F3F3'}
//                       name="RefFullName"
//                       focusBorderColor="#ffffff"
//                       borderRadius={'8px'}
//                       borderColor={"#FFFFFF"}
//                       _placeholder={{ color: "#B4B1B1" }}
//                       _hover={{ borderColor: "#FFFFFF" }}
//                       type="text"
//                       onBlur={handleBlur}
//                       onChange={handleChange}
//                       value={values?.RefFullName}
//                     />
//                     {touched.RefFullName && errors.RefFullName && (
//                       <FormErrorMessage>{errors.RefFullName}</FormErrorMessage>
//                     )}
//                   </FormControl>
//                 </GridItem>
//                 <GridItem>
//                   <FormControl mt={4} isInvalid={errors.RefMembershipNumber && touched.RefMembershipNumber} color="#121212">
//                     <FormLabel htmlFor='RefMembershipNumber' fontSize={'16px'}>Referee membership Number</FormLabel>
//                     <Input
//                       placeholder="Enter Here"
//                       fontSize={"small"}
//                       bg={'#F3F3F3'}
//                       name="RefMembershipNumber"
//                       focusBorderColor="#ffffff"
//                       borderRadius={'8px'}
//                       borderColor={"#FFFFFF"}
//                       _placeholder={{ color: "#B4B1B1" }}
//                       _hover={{ borderColor: "#FFFFFF" }}
//                       type="text"
//                       onBlur={handleBlur}
//                       onChange={handleChange}
//                       value={values?.RefMembershipNumber}
//                     />
//                     {touched.RefMembershipNumber && errors.RefMembershipNumber && (
//                       <FormErrorMessage>{errors.RefMembershipNumber}</FormErrorMessage>
//                     )}
//                   </FormControl>
//                 </GridItem>
//                 <GridItem>
//                   <FormControl mt={4} isInvalid={errors.occupation && touched.occupation} color="#121212">
//                   <FormLabel htmlFor='occupation' fontSize={'16px'}>Occupation/Job Title <span style={{ color: "#D11A2A" }}>*</span> </FormLabel>
//                   <Input
//                     placeholder="Enter Here"
//                     fontSize={"small"}
//                     bg={'#F3F3F3'}
//                     name="occupation"
//                     focusBorderColor="#ffffff"
//                     borderRadius={'8px'}
//                     borderColor={"#FFFFFF"}
//                     _placeholder={{ color: "#B4B1B1" }}
//                     _hover={{ borderColor: "#FFFFFF" }}
//                     type="text"
//                     onBlur={handleBlur}
//                     onChange={handleChange}
//                     value={values?.occupation}
//                   />
//                   {touched.occupation && errors.occupation && (
//                     <FormErrorMessage>{errors.occupation}</FormErrorMessage>
//                   )}
//                   </FormControl>
//                 </GridItem>
//                 <GridItem>
//                   <FormControl mt={4} isInvalid={errors.RefPhoneNumber && touched.RefPhoneNumber} color="#121212">
//                     <FormLabel htmlFor='RefPhoneNumber' fontSize={'16px'}>Referee Phone Number <span style={{ color: "#D11A2A" }}>*</span></FormLabel>
//                     <Input
//                       placeholder="Enter Here"
//                       fontSize={"small"}
//                       bg={'#F3F3F3'}
//                       name="RefPhoneNumber"
//                       focusBorderColor="#ffffff"
//                       borderRadius={'8px'}
//                       borderColor={"#FFFFFF"}
//                       _placeholder={{ color: "#B4B1B1" }}
//                       _hover={{ borderColor: "#FFFFFF" }}
//                       type="number"
//                       onBlur={handleBlur}
//                       onChange={handleChange}
//                       value={values?.RefPhoneNumber}
//                     />
//                     {touched.RefPhoneNumber && errors.RefPhoneNumber && (
//                       <FormErrorMessage>{errors.RefPhoneNumber}</FormErrorMessage>
//                     )}
//                   </FormControl>
//                 </GridItem>
//                 <GridItem >
//                   <FormControl mt={4} isInvalid={errors.RefEmailAddress && touched.RefEmailAddress} color="#121212">
//                   <FormLabel htmlFor='RefEmailAddress' fontSize={'16px'}>Referee Email Address <span style={{ color: "#D11A2A" }}>*</span></FormLabel>
//                   <Input
//                     placeholder="Enter Here"
//                     fontSize={"small"}
//                     bg={'#F3F3F3'}
//                     name="RefEmailAddress"
//                     focusBorderColor="#ffffff"
//                     borderRadius={'8px'}
//                     borderColor={"#FFFFFF"}
//                     _placeholder={{ color: "#B4B1B1" }}
//                     _hover={{ borderColor: "#FFFFFF" }}
//                     type="email"
//                     onBlur={handleBlur}
//                     onChange={handleChange}
//                     value={values?.RefEmailAddress}
//                   />
//                   {touched.RefEmailAddress && errors.RefEmailAddress && (
//                     <FormErrorMessage>{errors.RefEmailAddress}</FormErrorMessage>
//                   )}
//                   </FormControl>
//                 </GridItem>
//                 <GridItem>
//                   <FormControl mt={4} isInvalid={errors.refereeQualifications && touched.refereeQualifications}
//                       color="#121212" fontFamily={'inter'}>
//                     <FormLabel htmlFor='refereeQualifications'  fontSize={"16px"}>Referee Qualifications</FormLabel>
//                     <Select
//                         name="refereeQualifications"
//                         onBlur={handleBlur}
//                         onChange={handleChange}
//                         bg={'#F3F3F3'}
//                         borderRadius={"8px"}
//                         focusBorderColor="#ffffff"
//                         borderColor={"#FFFFFF"}
//                         placeholder='Select Here'
//                         _hover={{ borderColor: "#FFFFFF" }}
//                         _placeholder={{ color: "#B4B1B1" }}
//                         value={values?.refereeQualifications}
//                       >

//                       <option value='Masters'>Masters</option>
//                       <option  value='Bachelors'>Bachelors</option>
//                       </Select>
//                     {touched.refereeQualifications && errors.refereeQualifications && (
//                       <FormErrorMessage>{errors.refereeQualifications}</FormErrorMessage>
//                     )}
//                   </FormControl>
//                 </GridItem>
//               </Grid>
//             </Box>
//           </Form>
//         )}
//       </Formik>
//       <Divider border={'1px solid #D3D3D3'} my={10} />
//       <Flex flexDirection={"column"}  gap={2} mt={10} mb={5} fontWeight={'400'} fontSize={'16px'} lineHeight={'18.75px'} fontFamily={'roboto'} px={['30px', '40px', '40px', '50px']}>
//         <Text mb={5} color={'#121212'} fontFamily={'roboto'} fontSize={'20px'} fontWeight={'700'} lineHeight={'21px'}>Data Protection</Text>
//         <Checkbox colorScheme='green' color={'#54595F'} >
//           I certify that the information given above is , to the best of my knowledge, accurate in all respects. I have read and accepted the regulations, terms and conditions for ICSAN students.
//         </Checkbox>
//         <Checkbox colorScheme='green' color={'#54595F'} >
//           The institute occasionally supplies mailing lists, on a restricted basis, to other approved organisations. If you prefer not to receive information by direct mail by those to whom we supply these lists, then please tick the box.
//         </Checkbox>
//         </Flex>
//     </Box>
//   )
// }

// export default StudtMarriageRefereeInformationAppForm;

// import { Box, Button, Flex, FormControl, FormErrorMessage, FormLabel, Input, Text, Textarea } from '@chakra-ui/react';
// import React from 'react'
// import { useDispatch } from 'react-redux';
// import { setFormModal } from '../redux/slices/modalSlice';
// import { emailFormSchema } from '../utils/formValidationSchema';
// import { Form, Formik } from 'formik';

// const Email = () => {
//   const dispatch = useDispatch();

//   const initialValues = {
//     to: [],
//     cc: [],
//     bcc: [],
//     subject: '',
//     message: ''
//   };

//   const handleSubmit = async (values) => {
//     console.log('values', values);
//     dispatch(setFormModal({ status: false, data: null }));
//   }
//   return (
//     <>
//       <Formik
//         enableReinitialize
//         initialValues={initialValues}
//         validationSchema={emailFormSchema}
//         onSubmit={(values) => handleSubmit(values)}
//       >
//         {({
//           errors, touched, values, handleBlur, handleChange
//         }) => (
//           <Form >
//             <Box bgColor={'white'} p={3} px={5}>
//               <Text fontSize={'18px'} fontWeight={700} px={5} py={5} color={'#D11A2A'} opacity={'50%'}>Send Email</Text>
//               <Box bgColor={'white'} >
//                 <FormControl mt={4} isInvalid={errors.to && touched.to} color="#121212">
//                   <FormLabel htmlFor='to' px={5} fontSize={'16px'} color={'#222B45'} opacity={'0.5'} fontWeight={700}>T0</FormLabel>
//                   <Input
//                     placeholder="Enter Here"
//                     fontSize={"small"}
//                     bg={'#F3F3F3'}
//                     name="to"
//                     focusBorderColor="#ffffff"
//                     borderRadius={'5px'}
//                     borderColor={"#FFFFFF"}
//                     _placeholder={{ color: "#B4B1B1" }}
//                     _hover={{ borderColor: "#FFFFFF" }}
//                     type="email"
//                     onBlur={handleBlur}
//                     onChange={handleChange}
//                     value={values?.to}
//                   />
//                   {touched.to && errors.to && (
//                     <FormErrorMessage>{errors.to}</FormErrorMessage>
//                   )}
//                 </FormControl>
//               </Box>
//               <Box bgColor={'white'} p={3} px={5} border={'1px solid #DADADA'} borderRadius={'5px'} marginTop={10}>
//                 <Text color={'#222B45'} opacity={'0.5'} fontWeight={700} fontSize={'18px'}>Compose Email</Text>
//                 <FormControl mt={4} isInvalid={errors.cc && touched.cc} color="#121212">
//                   <FormLabel htmlFor='cc' fontSize={'16px'}></FormLabel>
//                   <Input
//                     placeholder="Cc "
//                     fontSize={"small"}
//                     bg={'#F3F3F3'}
//                     name="cc"
//                     focusBorderColor="#ffffff"
//                     borderRadius={'5px'}
//                     borderColor={"#FFFFFF"}
//                     _placeholder={{ color: "#B4B1B1" }}
//                     _hover={{ borderColor: "#FFFFFF" }}
//                     type="email"
//                     onBlur={handleBlur}
//                     onChange={handleChange}
//                     value={values?.cc}
//                   />
//                   {touched.cc && errors.cc && (
//                     <FormErrorMessage>{errors.cc}</FormErrorMessage>
//                   )}
//                 </FormControl>
//                 <FormControl mt={4} isInvalid={errors.bcc && touched.bcc} color="#121212">
//                   <FormLabel htmlFor='bcc' fontSize={'16px'}></FormLabel>
//                   <Input
//                     placeholder="Bcc"
//                     fontSize={"small"}
//                     bg={'#F3F3F3'}
//                     name="bcc"
//                     focusBorderColor="#ffffff"
//                     borderRadius={'5px'}
//                     borderColor={"#FFFFFF"}
//                     _placeholder={{ color: "#B4B1B1" }}
//                     _hover={{ borderColor: "#FFFFFF" }}
//                     type="email"
//                     onBlur={handleBlur}
//                     onChange={handleChange}
//                     value={values?.bcc}
//                   />
//                   {touched.bcc && errors.bcc && (
//                     <FormErrorMessage>{errors.bcc}</FormErrorMessage>
//                   )}
//                 </FormControl>
//                 <FormControl mt={4} isInvalid={errors.subject && touched.subject} color="#121212">
//                   <FormLabel htmlFor='subject' fontSize={'16px'}></FormLabel>
//                   <Input
//                     placeholder="Subject"
//                     fontSize={"small"}
//                     bg={'#F3F3F3'}
//                     name="subject"
//                     focusBorderColor="#ffffff"
//                     borderRadius={'5px'}
//                     borderColor={"#FFFFFF"}
//                     _placeholder={{ color: "#B4B1B1" }}
//                     _hover={{ borderColor: "#FFFFFF" }}
//                     type="text"
//                     onBlur={handleBlur}
//                     onChange={handleChange}
//                     value={values?.subject}
//                   />
//                   {touched.subject && errors.subject && (
//                     <FormErrorMessage>{errors.subject}</FormErrorMessage>
//                   )}
//                 </FormControl>
//                 <FormControl mt={4} isInvalid={errors.message && touched.message} color="#121212">
//                   <FormLabel htmlFor='message' fontSize={'16px'}></FormLabel>
//                   <Textarea
//                     minH={'200px'}
//                     placeholder="Message"
//                     fontSize={"small"}
//                     bg={'#F3F3F3'}
//                     name="message"
//                     focusBorderColor="#ffffff"
//                     borderRadius={'5px'}
//                     borderColor={"#FFFFFF"}
//                     _placeholder={{ color: "#B4B1B1" }}
//                     _hover={{ borderColor: "#FFFFFF" }}
//                     type="text"
//                     onBlur={handleBlur}
//                     onChange={handleChange}
//                     value={values?.message}
//                   />
//                   {touched.message && errors.message && (
//                     <FormErrorMessage>{errors.message}</FormErrorMessage>
//                   )}
//                 </FormControl>
//               </Box>
//               <Flex justifyContent={'end'} alignItems={"center"} gap={5}>
//                 <Button
//                   mt={10} fontSize={'14px'} fontWeight={'500'} lineHeight={'16px'}
//                   width={"118px"}
//                   background={"brand.primary"}
//                   _hover={{ background: " " }}
//                   color={"#FFFFFF"}
//                   type="submit"
//                   // isLoading={loading}
//                   loadingText="Saving ..."
//                 >
//                   Send Email
//                 </Button>
//                 <Button
//                   mt={10} fontSize={'14px'} fontWeight={'500'} lineHeight={'16px'}
//                   width={"118px"}
//                   background={""}
//                   _hover={{ background: " " }}
//                   color={"#8F9BB3"}
//                   onClick={() => {
//                     dispatch(setFormModal({ status: false, data: null }));
//                   }}
//                 >
//                   Cancel
//                 </Button>
//               </Flex>
//             </Box>
//           </Form>
//         )}
//       </Formik>
//     </>
//   )
// }

// export default Email;

{
  /* <Button mt={2} fontSize={'14px'} fontWeight={'500'}         lineHeight={'16px'} width={"134px"}
    background={"brand.primary"} _hover={{ background: " " }} color={"#FFFFFF"}
    type="submit"
    isLoading={loading}
    loadingText="Uploading ..."
    >
    Add Certificate 
</Button> */
}

// export const convertFileToBase64 = (file) => {
//     if(file){
//       return new Promise((resolve, reject) => {
//         const reader = new FileReader();
//         reader.readAsDataURL(file);
//         reader.onload = () => resolve(reader.result.split(',')[1]); // Extract Base64 string
//         reader.onerror = error => reject(error);
//       });
//     }else{
//       return Promise.reject(new Error("File is undefined"));
//     }
//   }

// import {File_URL} from "../config/settings";

// export const convertFileToBase64 = (file) => {
//   return new Promise((resolve, reject) => {
//     if (!file) {
//       reject(new Error("File is undefined"));
//       return;
//     }
//     // Check if the file is already a Blob
//     if (file instanceof Blob) {
//       // If it's a Blob, proceed with reading it as Base64
//       const reader = new FileReader();
//       reader.readAsDataURL(file);
//       reader.onload = () => resolve(reader.result.split(',')[1]); // Extract Base64 string
//       reader.onerror = error => reject(error);
//     } else if (typeof file === 'string') {
//       // If it's a string, assume it's a file path and fetch it
//       const filePathURL = `${File_URL}${file}`;
//       console.log('filePathURL', filePathURL);
//       fetch(filePathURL)
//         .then(response => {
//           if (!response.ok) {
//             throw new Error(`Network response was not ok: ${response.statusText}`)
//           }
//           console.log('response', response);
//           return response.blob();
//         })
//         .then(blob => {
//           // Once fetched, read it as Base64
//           const reader = new FileReader();
//           reader.readAsDataURL(blob);
//           reader.onload = () => resolve(reader.result.split(',')[1]); // Extract Base64 string
//           reader.onerror = error => reject(error);
//         })
//         .catch(error => reject(error));
//     } else {
//       // If it's neither a Blob nor a string, reject with an error
//       reject(new Error("Unsupported file type"));
//     }
//   });
// };

//  for the pagination:
// departmentSlice:
// import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
// import { BASE_URL } from "../../config/settings";
// import httpRequest from "../../utils/httpRequest";

// const initialState = {
//   loading: false,
//   error: null,
//   department: [],
//   editDepartment: "",
//   currentPage: 1,
//   pageSize: 5,
//   totalPages: 0,
//   totalRecord: 0,
// };

// export const fetchDepartment = createAsyncThunk(
//   "departmentMgt/fetchDepartment",
//   async ({ currentPage, pageSize }) => {
//     return httpRequest(`${BASE_URL}/v2/Department?Page=${currentPage}&PageSize=${pageSize}`);
//   }
// );

// export const createDepartment = createAsyncThunk(
//   "departmentMgt/createDepartment",
//   async (arg, { rejectWithValue }) => {
//     try {
//       const response = await httpRequest(
//         `${BASE_URL}/v2/Department`,
//         "post",
//         arg
//       );
//       if (response?.response?.data) {
//         throw response;
//       }
//       return response;
//     } catch (error) {
//       return rejectWithValue(error?.response?.data);
//     }
//   }
// );

// const departmentMgtSlice = createSlice({
//   name: "departmentMgt",
//   initialState,
//   reducers: {
//     setEditDepartment: (state, { payload }) => {
//       state.editDepartment = payload;
//     },
//     setPage: (state, { payload }) => {
//       state.currentPage = payload;
//     },
//     setPageSize: (state, { payload }) => {
//       state.pageSize = payload;
//     },
//   },
//   extraReducers: (builder) => {
//     // get Department:
//     builder.addCase(fetchDepartment.pending, (state) => {
//       state.loading = true;
//     });

//     builder.addCase(fetchDepartment.fulfilled, (state, { payload }) => {
//       state.loading = false;
//       state.department = payload?.data;
//       state.currentPage = payload?.currentPage;
//       state.totalPages = payload?.totalPages;
//       state.totalRecord = payload?.totalRecord;
//       state.error = null;
//     });

//     builder.addCase(fetchDepartment.rejected, (state, { payload }) => {
//       state.loading = false;
//       state.error = payload?.error?.description;
//     });

//     // create Department:
//     builder.addCase(createDepartment.pending, (state) => {
//       state.loading = true;
//     });

//     builder.addCase(createDepartment.fulfilled, (state, { payload }) => {
//       state.loading = false;
//       state.error = null;
//     });

//     builder.addCase(createDepartment.rejected, (state, { payload }) => {
//       state.loading = false;
//       state.error = payload?.error?.description;
//     });
//   },
// });

// export const { setEditDepartment , setPage, setPageSize} = departmentMgtSlice.actions;
// export default departmentMgtSlice.reducer;

//customTable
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
//   data, currentPages, totalRecord,totalPages,pageSize, onPageChange, onPageSizeChange,
//   dataKeys,
//   transformRow,
//   theadBg,
//   pageNumber,
//   pageCount,
//   title,
//   variant = true,
//   onClickRowAction,
//   showPagination = true
// }) => {
//   let initialCount =
//     pageNumber && pageCount ? pageNumber * pageCount - pageCount : 0;

//   const [loading, setLoading] = useState(true);
//   const [filteredData, setFilteredData] = useState([]);
//   const [currentPage, setCurrentPage] = useState(currentPages);
//   const searchTerm = useSelector((state) => state?.searchFilter?.searchData);
//   const filterTerm = useSelector((state) => state?.searchFilter?.filterData);
//   const itemsPage = useSelector((state) => state?.searchFilter?.itemPerPage);
//   const itemsPerPage = itemsPage ? itemsPage : pageSize;

//   useEffect(() => {
//     setCurrentPage(1); // Reset current page to 1 whenever search term changes
//   }, [searchTerm, itemsPage]);

//   // const totalPages = showPagination ? Math.ceil(filteredData?.length / itemsPerPage) : Math.ceil(filteredData?.length);
//   const startIndex = (currentPage - 1) * itemsPerPage;
//   const endIndex = startIndex + itemsPerPage;
//   const slicedData = showPagination ? filteredData?.slice(startIndex, endIndex) : filteredData;
//   const paginationData = {
//     currentPage,
//     setCurrentPage,
//     totalPages,
//     itemsPerPage,
//     totalRecord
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
//             ) : loading ? (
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

//Pagination:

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
//   data, currentPages, totalRecord,totalPages,pageSize, onPageChange, onPageSizeChange,
//   dataKeys,
//   transformRow,
//   theadBg,
//   pageNumber,
//   pageCount,
//   title,
//   variant = true,
//   onClickRowAction,
//   showPagination = true
// }) => {
//   let initialCount =
//     pageNumber && pageCount ? pageNumber * pageCount - pageCount : 0;

//   const [loading, setLoading] = useState(true);
//   const [filteredData, setFilteredData] = useState([]);
//   const [currentPage, setCurrentPage] = useState(currentPages);
//   const searchTerm = useSelector((state) => state?.searchFilter?.searchData);
//   const filterTerm = useSelector((state) => state?.searchFilter?.filterData);
//   const itemsPage = useSelector((state) => state?.searchFilter?.itemPerPage);
//   const itemsPerPage = itemsPage ? itemsPage : pageSize;

//   useEffect(() => {
//     setCurrentPage(1); // Reset current page to 1 whenever search term changes
//   }, [searchTerm, itemsPage]);

//   // const totalPages = showPagination ? Math.ceil(filteredData?.length / itemsPerPage) : Math.ceil(filteredData?.length);
//   const startIndex = (currentPage - 1) * itemsPerPage;
//   const endIndex = startIndex + itemsPerPage;
//   const slicedData = showPagination ? filteredData?.slice(startIndex, endIndex) : filteredData;
//   const paginationData = {
//     currentPage,
//     setCurrentPage,
//     totalPages,
//     itemsPerPage,
//     totalRecord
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
//             ) : loading ? (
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

// departmentManagement
// import React, { useCallback, useEffect, useState }  from 'react'
// import { useDispatch, useSelector } from 'react-redux';
// import { Box, Flex, Menu, MenuButton, MenuItem, MenuList, Text, Alert,AlertIcon, AlertTitle  } from '@chakra-ui/react';
// import { BsThreeDotsVertical } from 'react-icons/bs';
// import { setFormModal } from '../redux/slices/modalSlice';
// import Create from '../components/layout/Create';
// import CustomTable from '../components/CustomTable';
// import { checkPermissions} from '../components/CheckPermission';
// import SortBy from '../components/SortBy';
// import {clearsearchFilter} from "../redux/slices/searchFilterSlice";
// import {fetchDepartment, setEditDepartment, setPage, setPageSize,} from '../redux/slices/departmentMgtSlice';
// import DotLoader from '../components/loaders/DotLoader';
// import { BASE_URL } from "../config/settings";
// import {setloadTost} from "../redux/slices/toastSlice";
// import httpRequest from "../utils/httpRequest";

// function DepartmentManagement() {
//   const dispatch = useDispatch();
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const errorsArray = Array.isArray(error) ? error : [error];
//   const {department, currentPage, pageSize, totalPages, totalRecord} = useSelector((state) => state?.departmentMgt);

//   const getAllDepartments = useCallback( async() => {
//     setLoading(true);
//     setError("");
//     try {
//       const response = await dispatch(fetchDepartment({ currentPage, pageSize }));
//       // console.log('examCentre response', response);
//       if (response?.payload?.name === "AxiosError"){
//         setLoading(false);
//         setError(response?.payload?.response?.data?.errors?.map((errors) => errors) || response?.payload?.response?.data?.error?.description || "Failed to get Department, please check your request/network");
//       }
//       setLoading(false);

//     } catch (error) {
//       setError(error?.payload?.message || "Failed to get Department, please check your network");
//     }
//   }, [dispatch, currentPage, pageSize]);

//   useEffect(() => {
//     dispatch(clearsearchFilter());
//     getAllDepartments();
//   }, [dispatch, getAllDepartments]);

//   const addDepartmentPermission = checkPermissions( 'Department Management', 'Department Management', 'Create', 'Granted' );
//   const editDepartmentPermission = checkPermissions( 'Department Management', 'Department Management', 'Edit', 'Granted' );
//   const deleteDepartmentPermission = checkPermissions( 'Department Management', 'Department Management', 'Delete', 'Granted' );

//   const createData = {
//     onClick: () => { dispatch(setFormModal({ status: true, title: "Add Department", type: "addDepartment", })); },
//     createText: "Add Department",
//   }
//   const handleEdit = (item) => {
//     dispatch(setEditDepartment(item));
//     dispatch(setFormModal({status:true, title: "Edit Department", type:"editDepartment"}));
//   }

//   const handleDelete = async (item) => {
//     // console.log(item);
//     setError('');
//    try {
//       const response = await httpRequest(`${BASE_URL}/v2/Department/${item?.id}`,
//       'delete',
//     );
//     // console.log(response);
//     if(response?.isSuccess === true){
//       setError('');
//       dispatch(fetchDepartment());
//       dispatch(setloadTost({ title: 'Department Deleted', description: `${item?.name}  Deleted successfully`, status: 'success', duration: 5000, isClosable: true, position: 'top' }));
//    }else{
//       setError(response?.payload?.response?.data?.errors?.map((errors) => errors) || response?.payload?.response?.data?.error?.description || "Failed to delete Department");
//     }

//    } catch (error) {
//     setError(error?.response?.message || "Failed to delete Department");
//    }

// }

//   const handlePageChange = (page) => {
//     dispatch(setPage(page));
//     getAllDepartments();
//   };

//   const handlePageSizeChange = (size) => {
//     dispatch(setPageSize(size));
//     getAllDepartments();
//   };

//   const tableProps = {
//     data: department,
//     title: {
//       departmentName: "Department Name",
//       departmentCode: "Department Code",
//       deptStatus: "Status",
//       Details: "",
//     },
//     dataKeys: [
//       "departmentName",
//       "departmentCode",
//       "deptStatus",
//       "Details",
//     ],
//     transformRow: (item) => ({
//       departmentName: item && <Box>{item?.name}</Box>,
//       departmentCode: item && <Box>{item?.code}</Box>,
//       deptStatus: item && <Box color={item?.isActive ? "#3064FC" : "#D11A2A"} >{item?.isActive ? "Active" : "Inactive"}</Box>,
//       Details: item && (
//         <Menu px={'10px'}>
//           {
//             !editDepartmentPermission && !deleteDepartmentPermission ? null : (
//               <MenuButton>
//                 <BsThreeDotsVertical />
//               </MenuButton>
//             )
//           }
//           <MenuList>
//             {
//               editDepartmentPermission ? (
//                 <MenuItem onClick={() => handleEdit(item)}>Edit</MenuItem>
//               ) : null
//             }
//             {
//               deleteDepartmentPermission ? (
//                 <MenuItem onClick={() => handleDelete(item)}>Delete</MenuItem>
//               ) : null
//             }
//           </MenuList>
//         </Menu>
//       ),
//     }),
//   };

//   return (
//     <Box py={'30px'} minH={'100vh'} bgColor={'#FFF'}>
//     <Flex flexDirection={'row'} justifyContent={'space-between'} alignItems={'center'} gap={'20px'} px={'20px'} borderBottom={'1px solid #B4B1B1'} pb={2} mb={5}>
//         <Text fontSize={'18px'} fontWeight={'700'} color={'brand.primary'} opacity={'50%'}>Department Management</Text>
//         <Flex flexDirection={["column", "column", "row"]} gap={[3, null, null]}  justifyContent={'center'} alignItems={'center'} >
//           {
//             addDepartmentPermission ? (
//               <Create {...createData} />
//             ) : null
//           }
//           <SortBy />
//         </Flex>
//     </Flex>
//     {
//       loading ? (
//         <Flex justifyContent={'center'} alignItems={'center'}>
//           <DotLoader />
//         </Flex>
//       ): (
//         <>
//           {
//           error ? (
//             <Alert status="error" className="mt-3" mb={3}>
//                 <AlertIcon />
//                 <AlertTitle>{errorsArray.join(', ')}</AlertTitle>
//             </Alert>
//             )
//             : (<CustomTable {...tableProps} currentPages={currentPage} totalRecord={totalRecord}
//               totalPages={totalPages}
//               pageSize={pageSize}
//               onPageChange={handlePageChange}
//               onPageSizeChange={handlePageSizeChange}

//             />)
//           }
//         </>
//       )
//     }
// </Box>
//   )
// }

// export default DepartmentManagement

// Education Dashboard.

// import React from 'react';
// import { Box, Flex, Text } from '@chakra-ui/react';
// import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

// const EducationPieChart = ({name, number, colors, pieChartData}) => {

//     // const colors = [color1, color2];
//     // const sumTotal = pieChartData.reduce((acc, data) => acc + data.value, 0);
//     const RADIAN = Math.PI / 180;
//     const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent, index }) => {
//     const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
//     const x = cx + radius * Math.cos(-midAngle * RADIAN);
//     const y = cy + radius * Math.sin(-midAngle * RADIAN);
//     const { value } = pieChartData[index];

//     return (
//         <text style={{fontWeight:"800", fontSize:"14px", lineHeight:"9.68px", fontFamily:"inter"}} x={x} y={y} fill="rgba(255, 255, 255, 0.5)" textAnchor="middle" dominantBaseline="middle">
//         {value}
//         </text>
//     );
//     };

//   return (
//     <Box bg={'#FFFFFF'} borderRadius={'20px'} p={4} h={['100%','100%','300px']}
//     sx={{
//         overflowY: "scroll",
//       scrollbarWidth: "none",
//       msOverflowStyle: "none",
//       "-ms-overflow-style": "none",
//       "&::-webkit-scrollbar": {
//         display: "none",
//       },
//     }}
//     overflowY={"auto"}
//     >
//         <Flex justifyContent={'space-between'} alignItems={'center'} >
//             <Flex flexDirection={'column'}>
//                 <Text color={'#4D4D4D'} letterSpacing={'-0.15px'} fontSize={'14px'} fontWeight={'500'} lineHeight={'21.41px'}>
//                     {name}
//                 </Text>
//                 <Text color={'#000000'} fontSize={'24px'} fontWeight={'700'} lineHeight={'29.05px'} fontFamily={'inter'}>{number}</Text>
//             </Flex>
//         </Flex>
//         <Flex flexDirection={['row', 'row', 'row', 'column-reverse', 'row']} gap={2} alignContent={'center'} >
//             <Flex direction="column" justify="center" py={5} gap={2}>
//                 {
//                 pieChartData.map((item, index) => (
//                 <Flex alignItems={'center'} justifyContent={'space-between'} key={index} >
//                     <Flex alignItems={'center'} gap={2}>
//                         <Box bg={colors && colors[index % colors.length]} h={2} w={4} borderRadius="3px" ></Box>
//                         <Text fontSize="9.75px" lineHeight={"12.61px"} color="#000000B2" fontWeight={'700'} fontFamily={'inter'}>
//                             {item.value} <span style={{fontWeight:"400", }}>{item.name}</span>
//                         </Text>
//                     </Flex>
//                 </Flex>
//                 ))
//                 }
//             </Flex>
//             <ResponsiveContainer width="100%" height={220} >
//                 <PieChart>
//                     <Pie
//                     data={pieChartData}
//                     cx="50%"
//                     cy="50%"
//                     innerRadius={30}
//                     outerRadius={62}
//                     fill="#8884d8"
//                     paddingAngle={5}
//                     dataKey="value"
//                     cornerRadius={8}
//                     labelLine={false}
//                     label={renderCustomizedLabel}
//                     >
//                     {pieChartData.map((entry, index) => (
//                         <Cell key={`cell-${index}`} fill={colors && colors[index % colors.length]} />
//                     ))}
//                     </Pie>
//                 </PieChart>
//             </ResponsiveContainer>

//         </Flex>
//     </Box>
//   )
// }

// export default EducationPieChart;

// Forgot password:
// import { useEffect, useState } from "react";
// import {
//   Button,
//   Flex,
//   FormLabel,
//   Input,
//   Text,
//   FormControl,
//   FormErrorMessage,
//   Alert,
//   AlertIcon,
//   AlertTitle,
// } from "@chakra-ui/react";
// import React from "react";
// import { useNavigate } from "react-router-dom";
// import { Form, Formik } from "formik";
// import { signInSchema } from "../utils/formValidationSchema";
// import { useDispatch, useSelector } from "react-redux";
// import { addLoginUser } from "../redux/slices/authSlice";
// import { signIn } from "../services/authService";
// import LoginImage from "../components/LoginImage";
// import { BiArrowBack } from "react-icons/bi";

// const ForgotPassword = () => {
//   const navigate = useNavigate();
//   const [error, setError] = useState(null);
//   const [isLoading, setIsLoading] = useState(null);
//   const auth = useSelector((state) => state.auth);
//   const dispatch = useDispatch();

//   const initialValues = {
//     password: "",
//   };

//   useEffect(() => {
//     if (auth?.user) {
//       return navigate("/dashboard");
//     }
//   }, [auth?.user, navigate]);

//   const handleSubmit = async (values) => {
//     setIsLoading(true);
//     try {
//       const response = await signIn(values);
//       if (response?.isSuccessful) {
//         dispatch(addLoginUser(response?.data));
//         return navigate("/dashboard");
//       } else {
//         throw new Error(
//           response?.data?.responseDescription || "Something went wrong"
//         );
//       }
//     } catch (error) {
//       setError(error.message);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <Flex w="full" h="100vh" overflow={"hidden"}>
//       <LoginImage />
//       <Flex h={"full"} w="full" justify={"center"} position={"relative"} alignItems={"center"}>
//         <Flex w={["90%", "80%", "90%", "80%"]}>
//           <Flex
//             direction={"column"}
//             bg={"white"}
//             width={"full"}
//             px={"1.5rem"}
//             py="2rem"
//           >

//             <BiArrowBack
//               size={"1.5rem"}
//               style={{ marginBottom: "2rem", cursor: "pointer" }}
//               onClick={() => navigate("/")}
//             />

//             <Flex justify={"space-between"} direction={"column"} mb="1.5rem">
//               <Text fontWeight={"700"} fontSize={"1.8rem"}>
//                 Forget Password?
//               </Text>
//               <Text fontSize={"1.25rem"}>
//                 Enter your email address to reset password
//               </Text>
//             </Flex>

//             {error && (
//               <Alert status="error" className="mt-3">
//                 <AlertIcon />
//                 <AlertTitle>{error}</AlertTitle>
//               </Alert>
//             )}

//             <Formik
//               enableReinitialize
//               initialValues={initialValues}
//               validationSchema={signInSchema}
//               onSubmit={(values) => handleSubmit(values)}
//             >
//               {({ errors, touched, handleBlur, handleChange }) => (
//                 <Form mt={4}>
//                   <FormControl
//                     isInvalid={errors.email && touched.email}
//                     mb={5}
//                     color="black"
//                   >
//                     <FormLabel>Email</FormLabel>
//                     <Input
//                       required
//                       placeholder="Enter email address"
//                       bgColor={"#F3F3F3"}
//                       borderRadius={0}
//                       borderColor={"transparent"}
//                       mb="1rem"
//                       name="email"
//                       onBlur={handleBlur}
//                       onChange={handleChange}
//                     />
//                     {touched.email && errors.email && (
//                       <FormErrorMessage>{errors.email}</FormErrorMessage>
//                     )}
//                   </FormControl>

//                   <Button
//                     isLoading={isLoading}
//                     color={"white"}
//                     bgColor={"#D11A2A"}
//                     borderRadius="8px"
//                     mt={"4rem"}
//                     mb="1rem"
//                     w={"full"}
//                     type="submit"
//                     _hover={{backgroundColor: ""}}
//                   >
//                     Send
//                   </Button>
//                 </Form>
//               )}
//             </Formik>
//           </Flex>
//         </Flex>
//       </Flex>

//     </Flex>
//   );
// };

// export default ForgotPassword;

// Reset password:
// import { useState } from "react";
// import {
//   Button,
//   Flex,
//   FormLabel,
//   Input,
//   Text,
//   FormControl,
//   FormErrorMessage,
//   Alert,
//   AlertIcon,
//   AlertTitle,
//   InputGroup,
//   InputRightElement,
// } from "@chakra-ui/react";
// import React from "react";
// import { Form, Formik } from "formik";
// import * as yup from "yup";
// import { BsEye, BsEyeSlash } from "react-icons/bs";
// import CustomNotification from "../components/CustomNotification";
// import { FaCheckCircle } from "react-icons/fa";
// import LoginImage from "../components/LoginImage";
// import { BiArrowBack } from "react-icons/bi";
// import { useNavigate } from "react-router-dom";

// export const Cont = ({
//   message,
//   buttonText,
//   link,
//   icon = <FaCheckCircle size={"4rem"} color="#5CBF14" />,
//   showNotif,
// }) => {
//   const navigate = useNavigate();

//   return (
//     <Flex direction="column" alignItems={"center"} justify={"center"}>
//       {icon}
//       <Text fontWeight={"700"} mt={8}>
//         {message}
//       </Text>
//       <Flex justify={"center"} mt={8}>
//         <Button
//           onClick={() => {
//             showNotif && showNotif(false);
//             link && navigate(link);
//           }}
//         >
//           {buttonText}
//         </Button>
//       </Flex>
//     </Flex>
//   );
// };

// const NewPassword = () => {
//   const navigate = useNavigate();
//   const [showPassword, setShowPassword] = useState(false);
//   const [showConfirmPassword, setShowConfirmPassword] = useState(false);
//   const [error] = useState(null);
//   const [showNotif, setShowNotif] = useState(false);

//   const initialValues = {
//     password: "",
//     confirmPassword: "",
//   };

//   const newPasswordSchema = yup.object().shape({
//     password: yup.string().required("You must enter password"),
//     confirmPassword: yup
//       .string()
//       .required("Please retype your password.")
//       .oneOf([yup.ref("password")], "Your passwords do not match."),
//   });

//   const handleSubmit = async (values) => {
//     setShowNotif(true);
//   };

//   return (
//     <Flex w="full" h="100vh" overflow={"hidden"}>
//       {showNotif ? (
//         <CustomNotification
//           content={
//             <Cont
//               buttonText={"Go to Login"}
//               link={"#"}
//               message={"Password Successfully Reset"}
//               showNotif={() => {
//                 setShowNotif(!showNotif);
//               }}
//             />
//           }
//         />
//       ) : null}
//       <LoginImage />
//       <Flex h={"full"} w="full" justify={"center"} position={"relative"} alignItems={'center'}>
//         <Flex w={["90%", "80%", "90%", "80%"]}>
//           <Flex
//             direction={"column"}
//             bg={"white"}
//             width={"full"}
//             px={"1.5rem"}
//             py="2rem"
//           >

//             <BiArrowBack
//               size={"1.5rem"}
//               style={{ marginBottom: "2rem", cursor: "pointer" }}
//               onClick={() => navigate("/")}
//             />

//             <Flex justify={"space-between"} direction={"column"} mb="1.5rem">
//               <Text fontWeight={"700"} fontSize={"1.8rem"}>
//                 Create New Password
//               </Text>
//               <Text fontSize={"sm"}>
//                 Enter a unique password to secure your account
//               </Text>
//             </Flex>

//             {error && (
//               <Alert status="error" className="mt-3">
//                 <AlertIcon />
//                 <AlertTitle>{error}</AlertTitle>
//               </Alert>
//             )}

//             <Formik
//               enableReinitialize
//               initialValues={initialValues}
//               validationSchema={newPasswordSchema}
//               onSubmit={(values) => handleSubmit(values)}
//               validateOnChange={false}
//               validateOnBlur={false}
//             >
//               {({ errors, touched, handleBlur, handleChange }) => (
//                 <Form mt={4}>
//                   <FormControl
//                     isInvalid={errors.password && touched.password}
//                     mb={5}
//                     color="black"
//                   >
//                     <FormLabel>Create Password</FormLabel>
//                     <InputGroup size="lg">
//                       <Input
//                         pr="4.5rem"
//                         type={showPassword ? "text" : "password"}
//                         placeholder="Enter your new password"
//                         name="password"
//                         onBlur={handleBlur}
//                         onChange={handleChange}
//                         bgColor={"#F3F3F3"}
//                       />
//                       <InputRightElement width="4.5rem">
//                         <Button
//                           h="1.75rem"
//                           size="sm"
//                           background={"none"}
//                           onClick={() => setShowPassword(!showPassword)}
//                         >
//                           {showPassword ? (
//                             <BsEye w={5} h={5} color="GrayText" />
//                           ) : (
//                             <BsEyeSlash color={"GrayText"} w={5} h={5} />
//                           )}
//                         </Button>
//                       </InputRightElement>
//                     </InputGroup>
//                     {touched.password && errors.password && (
//                       <FormErrorMessage>{errors.password}</FormErrorMessage>
//                     )}
//                   </FormControl>

//                   <FormControl
//                     isInvalid={
//                       errors.confirmPassword && touched.confirmPassword
//                     }
//                     mb={5}
//                     color="black"
//                   >
//                     <FormLabel>Confirm Password</FormLabel>
//                     <InputGroup size="lg">
//                       <Input
//                         pr="4.5rem"
//                         type={showConfirmPassword ? "text" : "password"}
//                         placeholder="Confirm your new password"
//                         name="confirmPassword"
//                         onBlur={handleBlur}
//                         onChange={handleChange}
//                         bgColor={"#F3F3F3"}
//                       />
//                       <InputRightElement width="4.5rem">
//                         <Button
//                           h="1.75rem"
//                           size="sm"
//                           background={"none"}
//                           onClick={() => setShowConfirmPassword(!showConfirmPassword)}
//                         >
//                           {showConfirmPassword ? (
//                             <BsEye w={5} h={5} color="GrayText" />
//                           ) : (
//                             <BsEyeSlash color={"GrayText"} w={5} h={5} />
//                           )}
//                         </Button>
//                       </InputRightElement>
//                     </InputGroup>
//                     {touched.confirmPassword && errors.confirmPassword && (
//                       <FormErrorMessage>
//                         {errors.confirmPassword}
//                       </FormErrorMessage>
//                     )}
//                   </FormControl>

//                   <Button
//                     mt={"2rem"}
//                     color={"white"}
//                     bgColor={"#23A455"}
//                     borderRadius="8px"
//                     mb="1rem"
//                     w={"full"}
//                     type="submit"
//                   >
//                     Send
//                   </Button>
//                 </Form>
//               )}
//             </Formik>
//           </Flex>
//         </Flex>
//       </Flex>

//     </Flex>
//   );
// };

// export default NewPassword;
