import React from "react";
import {
  Box,
  Flex,
  Text,
  FormControl,
  FormErrorMessage,
  FormLabel,
  Input,
  Divider,
  Select,
  Grid,
  GridItem,
  Button,
} from "@chakra-ui/react";
import { Form, Formik } from "formik";


const IndividualSponsorForm = ({ handlePrevious, handleNext }) => {
  
  return (
    <Box>
      <Formik
        enableReinitialize
      >
        {({
          errors,
          touched,
          values,
          handleBlur,
          handleChange,
          setFieldValue,
        }) => (
          <Form style={{ width: "100%" }}>
            <Box px={["30px", "40px", "40px", "50px"]}>
              <Text
                color={"#121212"}
                fontFamily={"roboto"}
                fontSize={"20px"}
                fontWeight={"700"}
                lineHeight={"21px"}
              >
                Kindly provide two sponsors who are current financial members of
                NCS
              </Text>
              <Text
                mt={3}
                mb={5}
                color={"#7A7A7A"}
                fontFamily={"roboto"}
                fontSize={"16px"}
                fontWeight={"400"}
                lineHeight={"18.75px"}
              >
                Please read the notes carefully before completing this form
              </Text>
              <Grid
                mb={5}
                templateColumns={[
                  "repeat(1, 1fr)",
                  "repeat(2, 1fr)",
                  "repeat(3, 1fr)",
                  "repeat(4, 1fr)",
                ]}
                gap={6}
              >
                <GridItem>
                  <FormControl
                    mt={4}
                    isInvalid={errors.RefFullName && touched.RefFullName}
                    color="#121212"
                  >
                    <FormLabel htmlFor="RefFullName" fontSize={"16px"}>
                      First Name<span style={{ color: "#D11A2A" }}>*</span>
                    </FormLabel>
                    <Input
                      placeholder="Enter Here"
                      fontSize={"small"}
                      bg={"#F3F3F3"}
                      name="RefFullName"
                      focusBorderColor="#ffffff"
                      borderRadius={"8px"}
                      borderColor={"#FFFFFF"}
                      _placeholder={{ color: "#B4B1B1" }}
                      _hover={{ borderColor: "#FFFFFF" }}
                      type="text"
                      onBlur={handleBlur}
                      onChange={handleChange}
                      value={values?.RefFullName}
                    />
                    {touched.RefFullName && errors.RefFullName && (
                      <FormErrorMessage>{errors.RefFullName}</FormErrorMessage>
                    )}
                  </FormControl>
                </GridItem>
                <GridItem>
                  <FormControl
                    mt={4}
                    isInvalid={
                      errors.RefMembershipNumber && touched.RefMembershipNumber
                    }
                    color="#121212"
                  >
                    <FormLabel htmlFor="RefMembershipNumber" fontSize={"16px"}>
                      Last Name
                    </FormLabel>
                    <Input
                      placeholder="Enter Here"
                      fontSize={"small"}
                      bg={"#F3F3F3"}
                      name="RefMembershipNumber"
                      focusBorderColor="#ffffff"
                      borderRadius={"8px"}
                      borderColor={"#FFFFFF"}
                      _placeholder={{ color: "#B4B1B1" }}
                      _hover={{ borderColor: "#FFFFFF" }}
                      type="text"
                      onBlur={handleBlur}
                      onChange={handleChange}
                      value={values?.RefMembershipNumber}
                    />
                    {touched.RefMembershipNumber &&
                      errors.RefMembershipNumber && (
                        <FormErrorMessage>
                          {errors.RefMembershipNumber}
                        </FormErrorMessage>
                      )}
                  </FormControl>
                </GridItem>
                <GridItem>
                  <FormControl
                    mt={4}
                    isInvalid={errors.occupation && touched.occupation}
                    color="#121212"
                  >
                    <FormLabel htmlFor="occupation" fontSize={"16px"}>
                      Membership Number
                      <span style={{ color: "#D11A2A" }}>*</span>{" "}
                    </FormLabel>
                    <Input
                      placeholder="Enter Here"
                      fontSize={"small"}
                      bg={"#F3F3F3"}
                      name="occupation"
                      focusBorderColor="#ffffff"
                      borderRadius={"8px"}
                      borderColor={"#FFFFFF"}
                      _placeholder={{ color: "#B4B1B1" }}
                      _hover={{ borderColor: "#FFFFFF" }}
                      type="text"
                      onBlur={handleBlur}
                      onChange={handleChange}
                      value={values?.occupation}
                    />
                    {touched.occupation && errors.occupation && (
                      <FormErrorMessage>{errors.occupation}</FormErrorMessage>
                    )}
                  </FormControl>
                </GridItem>
                <GridItem>
                  <FormControl
                    mt={4}
                    isInvalid={errors.RefPhoneNumber && touched.RefPhoneNumber}
                    color="#121212"
                  >
                    <FormLabel htmlFor="RefPhoneNumber" fontSize={"16px"}>
                      Grade<span style={{ color: "#D11A2A" }}>*</span>
                    </FormLabel>
                    <Select
                      name="refereeQualifications"
                      onBlur={handleBlur}
                      onChange={handleChange}
                      bg={"#F3F3F3"}
                      borderRadius={"8px"}
                      focusBorderColor="#ffffff"
                      borderColor={"#FFFFFF"}
                      placeholder="Select Here"
                      _hover={{ borderColor: "#FFFFFF" }}
                      _placeholder={{ color: "#B4B1B1" }}
                      value={values?.refereeQualifications}
                    >
                      <option value="Masters">Masters</option>
                      <option value="Bachelors">Bachelors</option>
                    </Select>
                    {touched.RefPhoneNumber && errors.RefPhoneNumber && (
                      <FormErrorMessage>
                        {errors.RefPhoneNumber}
                      </FormErrorMessage>
                    )}
                  </FormControl>
                </GridItem>
              </Grid>
              <Divider border={"1px solid #D3D3D3"} my={10} />

              <Grid
                mb={5}
                templateColumns={[
                  "repeat(1, 1fr)",
                  "repeat(2, 1fr)",
                  "repeat(3, 1fr)",
                  "repeat(4, 1fr)",
                ]}
                gap={6}
              >
                <GridItem>
                  <FormControl
                    mt={4}
                    isInvalid={
                      errors.RefEmailAddress && touched.RefEmailAddress
                    }
                    color="#121212"
                  >
                    <FormLabel htmlFor="RefEmailAddress" fontSize={"16px"}>
                      First Name <span style={{ color: "#D11A2A" }}>*</span>
                    </FormLabel>
                    <Input
                      placeholder="Enter Here"
                      fontSize={"small"}
                      bg={"#F3F3F3"}
                      name="RefEmailAddress"
                      focusBorderColor="#ffffff"
                      borderRadius={"8px"}
                      borderColor={"#FFFFFF"}
                      _placeholder={{ color: "#B4B1B1" }}
                      _hover={{ borderColor: "#FFFFFF" }}
                      type="email"
                      onBlur={handleBlur}
                      onChange={handleChange}
                      value={values?.RefEmailAddress}
                    />
                    {touched.RefEmailAddress && errors.RefEmailAddress && (
                      <FormErrorMessage>
                        {errors.RefEmailAddress}
                      </FormErrorMessage>
                    )}
                  </FormControl>
                </GridItem>

                <FormControl
                  mt={4}
                  isInvalid={errors.RefEmailAddress && touched.RefEmailAddress}
                  color="#121212"
                >
                  <FormLabel htmlFor="RefEmailAddress" fontSize={"16px"}>
                    Last Name <span style={{ color: "#D11A2A" }}>*</span>
                  </FormLabel>
                  <Input
                    placeholder="Enter Here"
                    fontSize={"small"}
                    bg={"#F3F3F3"}
                    name="RefEmailAddress"
                    focusBorderColor="#ffffff"
                    borderRadius={"8px"}
                    borderColor={"#FFFFFF"}
                    _placeholder={{ color: "#B4B1B1" }}
                    _hover={{ borderColor: "#FFFFFF" }}
                    type="email"
                    onBlur={handleBlur}
                    onChange={handleChange}
                    value={values?.RefEmailAddress}
                  />
                  {touched.RefEmailAddress && errors.RefEmailAddress && (
                    <FormErrorMessage>
                      {errors.RefEmailAddress}
                    </FormErrorMessage>
                  )}
                </FormControl>

                <FormControl
                  mt={4}
                  isInvalid={errors.RefEmailAddress && touched.RefEmailAddress}
                  color="#121212"
                >
                  <FormLabel htmlFor="RefEmailAddress" fontSize={"16px"}>
                    Membership Number<span style={{ color: "#D11A2A" }}>*</span>
                  </FormLabel>
                  <Input
                    placeholder="Enter Here"
                    fontSize={"small"}
                    bg={"#F3F3F3"}
                    name="RefEmailAddress"
                    focusBorderColor="#ffffff"
                    borderRadius={"8px"}
                    borderColor={"#FFFFFF"}
                    _placeholder={{ color: "#B4B1B1" }}
                    _hover={{ borderColor: "#FFFFFF" }}
                    type="email"
                    onBlur={handleBlur}
                    onChange={handleChange}
                    value={values?.RefEmailAddress}
                  />
                  {touched.RefEmailAddress && errors.RefEmailAddress && (
                    <FormErrorMessage>
                      {errors.RefEmailAddress}
                    </FormErrorMessage>
                  )}
                </FormControl>

                <GridItem>
                  <FormControl
                    mt={4}
                    isInvalid={
                      errors.refereeQualifications &&
                      touched.refereeQualifications
                    }
                    color="#121212"
                    fontFamily={"inter"}
                  >
                    <FormLabel
                      htmlFor="refereeQualifications"
                      fontSize={"16px"}
                    >
                      Grade
                    </FormLabel>
                    <Select
                      name="refereeQualifications"
                      onBlur={handleBlur}
                      onChange={handleChange}
                      bg={"#F3F3F3"}
                      borderRadius={"8px"}
                      focusBorderColor="#ffffff"
                      borderColor={"#FFFFFF"}
                      placeholder="Select Here"
                      _hover={{ borderColor: "#FFFFFF" }}
                      _placeholder={{ color: "#B4B1B1" }}
                      value={values?.refereeQualifications}
                    >
                      <option value="Masters">Masters</option>
                      <option value="Bachelors">Bachelors</option>
                    </Select>
                    {touched.refereeQualifications &&
                      errors.refereeQualifications && (
                        <FormErrorMessage>
                          {errors.refereeQualifications}
                        </FormErrorMessage>
                      )}
                  </FormControl>
                </GridItem>
              </Grid>
            </Box>

            <Flex
              px={["30px", "40px", "40px", "50px"]}
              flexDirection={["column", "row", "row"]}
              gap={["20px", "50px", "50px"]}
              alignItems={"center"}
              mt={["50px", "80px", "100px"]}
              mb={10}
            >
              <Button
                bg={"#A6A6A6"}
                color={"#FFFFFF"}
                fontWeight={"400"}
                fontSize={"16px"}
                lineHeight={"16px"}
                w={"200px"}
                textAlign={"center"}
                _active={{ bg: "" }}
                _hover={{ bg: "" }}
                onClick={handlePrevious}
              >
                Back
              </Button>
              <Button
                bg={"#23A455CC"}
                color={"#FFFFFF"}
                fontWeight={"700"}
                fontSize={"16px"}
                lineHeight={"16px"}
                w={"200px"}
                textAlign={"center"}
                _active={{ bg: "" }}
                _hover={{ bg: "" }}
                type="submit"
              >
                Next
              </Button>
            </Flex>
          </Form>
        )}
      </Formik>
    </Box>
  );
};

export default IndividualSponsorForm;
