import React from "react";
import CardComponent from "../components/CardComponent";
import {
  Box,
  Flex,
  FormControl,
  Grid,
  GridItem,
  Select,
  Text,
} from "@chakra-ui/react";
import Create from "../components/layout/Create";
import { setFormModal } from "../redux/slices/modalSlice";
import { useDispatch } from "react-redux";

const SubMgtPlans = () => {
  const dispatch = useDispatch();
  const createData = {
    onClick: () => {
      dispatch(
        setFormModal({ status: true, title: "Add Plan", type: "addPlan" })
      );
    },
    createText: "Add New Plan",
  };

  const handlePlanModal = (item) => {
    dispatch(
      setFormModal({
        status: true,
        title: `${item.text1} Payment Plan`,
        type: "paymentPlan",
      })
    );
    //  console.log(item)
  };

  const plansData = [
    {
      buttonText: "Enabled",
      text1: "One-time",
      text2: "100 Active Subscribers",
    },
    { buttonText: "Enabled", text1: "Annual", text2: "294 Active Subscribers" },
    {
      buttonText: "Enabled",
      text1: "Monthly",
      text2: "219 Active Subscribers",
    },
    {
      buttonText: "Enabled",
      text1: "Biennial",
      text2: "219 Active Subscribers",
    },
  ];

  return (
    <Box py={"30px"} minH={"100vh"} bgColor={"#FFF"}>
      <Flex
        flexDirection={["column", "column", "row"]}
        justifyContent={"space-between"}
        alignItems={"center"}
        gap={"20px"}
        px={"20px"}
        borderBottom={"1px solid #B4B1B1"}
        pb={2}
        mb={5}
      >
        <Text fontSize={"20px"} fontWeight={700} color={"#D11A2A"}>
          Plans
        </Text>
        <Flex justifyContent={"center"} alignItems={"center"} gap={"20px"}>
          <Create {...createData} />
          <Flex alignItems={"center"}>
            <FormControl w={"100px"}>
              <Select
                placeholder="sort by"
                border={"0"}
                color={"#404040"}
                fontSize={"14px"}
                fontWeight={"500"}
                lineHeight={"16px"}
                focusBorderColor="white"
              >
                <option value="option1">Option 1</option>
                <option value="option2">Option 2</option>
                <option value="option3">Option 3</option>
              </Select>
            </FormControl>
          </Flex>
        </Flex>
      </Flex>
      <Grid templateColumns="repeat(2, 1fr)">
        {plansData.map((item, index) => (
          <GridItem key={index}>
            <CardComponent
              buttonText={item.buttonText}
              text1={item.text1}
              text2={item.text2}
              handleModal={() => handlePlanModal(item)}
            />
          </GridItem>
        ))}
      </Grid>
    </Box>
  );
};

export default SubMgtPlans;
