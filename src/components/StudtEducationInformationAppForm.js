import React, { useState } from "react";
import { Form, Formik } from "formik";
import {
  Box,
  Button,
  FormControl,
  FormLabel,
  Grid,
  GridItem,
  Input,
  Text,
  FormErrorMessage,
  Flex,
  Checkbox,
} from "@chakra-ui/react";
import { useDispatch, useSelector } from "react-redux";
// import { studtEmploymentInformationAppFormSchema } from "../utils/formValidationSchema";
import { setEmploymentInfo, setCV } from "../redux/slices/individualRegistrationSlice";
// import { Select } from "chakra-react-select";

const StudtEducationInformationAppForm = ({ handlePrevious, handleNext }) => {
  const dispatch = useDispatch();
  const registeredIndividuals = useSelector(
    (state) => state?.individualRegistration?.registerStudent?.data
  );
  const employmentInfo = useSelector(
    (state) => state?.individualRegistration?.employmentInfo
  );
  const cv = useSelector(
    (state) => state?.individualRegistration?.cv
  );

  const [uploadedCVFileName, setUploadedCVFileName] = useState(
    cv?.name || ""
  );

  const formInitialValues = {
    cv: cv || null,
    jobTitle:
      employmentInfo?.jobTitle ||
      registeredIndividuals?.employmentInfo?.jobTitle ||
      "",
    department:
      employmentInfo?.department ||
      registeredIndividuals?.employmentInfo?.department ||
      "",
    employerName:
      employmentInfo?.employerName ||
      registeredIndividuals?.employmentInfo?.name ||
      "",
    employerPostCode:
      employmentInfo?.employerPostCode ||
      registeredIndividuals?.employmentInfo?.postalCode ||
      "",
    employerAddress:
      employmentInfo?.employerAddress ||
      registeredIndividuals?.employmentInfo?.address ||
      "",
    businessPhone:
      employmentInfo?.businessPhone ||
      registeredIndividuals?.employmentInfo?.phoneNumber ||
      "",
    businessEmail:
      employmentInfo?.businessEmail ||
      registeredIndividuals?.employmentInfo?.email ||
      "",
    businesscountry:
      employmentInfo?.businesscountry ||
      registeredIndividuals?.employmentInfo?.country ||
      "",
    communicationAddress:
      employmentInfo?.communicationAddress ||
      registeredIndividuals?.employmentInfo?.primaryAddress ||
      "",
  };

  const handleSubmit = async (values) => {
    dispatch(setEmploymentInfo(values));
    dispatch(setCV(values.cv));
    handleNext(values);
  };

  return (
    <Box px={["30px", "40px", "40px", "50px"]}>
      <Text
        color={"#121212"}
        fontFamily={"roboto"}
        fontSize={"20px"}
        fontWeight={"700"}
        lineHeight={"21px"}
      >
        Employment Information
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
        Please read the notes carefully before completing this form{" "}
      </Text>
      <Formik
        enableReinitialize
        initialValues={formInitialValues}
        // validationSchema={studtEmploymentInformationAppFormSchema}
        onSubmit={(values) => handleSubmit(values)}
      >
        {({
          errors,
          touched,
          values,
          handleBlur,
          handleChange,
          setFieldValue,
        }) => (
          <Form>
            {/* CV Upload Section */}
            <Box
              border="1px solid #E2E8F0"
              borderRadius="lg"
              p={5}
              mb={6}
              bg="#F9FAFB"
            >
              <Text fontSize="18px" fontWeight="600" mb={4}>
                Upload CV/Resume
              </Text>
              <FormControl isInvalid={errors.cv && touched.cv}>
                <FormLabel htmlFor="cv" fontSize="16px">
                  CV/Resume (PDF, DOC, DOCX - Max 5MB)
                  <Flex alignItems="center" gap={5} mt={2}>
                    <Text
                      as="label"
                      htmlFor="cv"
                      fontSize="13px"
                      bgColor="lightgray"
                      p={2}
                      borderRadius={5}
                      cursor="pointer"
                      _hover={{ bgColor: "gray.300" }}
                    >
                      {uploadedCVFileName ? "Update File" : "Choose File"}
                    </Text>
                  </Flex>
                </FormLabel>

                {uploadedCVFileName && (
                  <Text my={2} color="#7A7A7A" fontSize="14px">
                    Uploaded File: {uploadedCVFileName}
                  </Text>
                )}

                <Input
                  style={{ display: "none" }}
                  type="file"
                  name="cv"
                  id="cv"
                  fontSize="small"
                  onChange={(event) => {
                    const file = event.currentTarget.files[0];
                    setFieldValue("cv", file);
                    if (file) {
                      setUploadedCVFileName(file.name);
                    } else {
                      setUploadedCVFileName("");
                    }
                  }}
                  accept=".pdf, .doc, .docx"
                />

                {touched.cv && errors.cv && (
                  <FormErrorMessage>{errors.cv}</FormErrorMessage>
                )}
              </FormControl>
            </Box>

            <Grid
              templateColumns={[
                "repeat(1, 1fr)",
                "repeat(1, 1fr)",
                "repeat(2, 1fr)",
                "repeat(3, 1fr)",
              ]}
              gap={6}
            >
              <GridItem>
                <FormControl
                  mt={4}
                  isInvalid={errors.jobTitle && touched.jobTitle}
                  color="#121212"
                >
                  <FormLabel htmlFor="jobTitle" fontSize={"16px"}>
                    Job Title
                  </FormLabel>
                  <Input
                    placeholder="Enter Here"
                    fontSize={"small"}
                    bg={"#F3F3F3"}
                    name="jobTitle"
                    focusBorderColor="#ffffff"
                    borderRadius={"8px"}
                    borderColor={"#FFFFFF"}
                    _placeholder={{ color: "#B4B1B1" }}
                    _hover={{ borderColor: "#FFFFFF" }}
                    type="text"
                    onBlur={handleBlur}
                    onChange={handleChange}
                    value={values?.jobTitle}
                  />
                  {touched.jobTitle && errors.jobTitle && (
                    <FormErrorMessage>{errors.jobTitle}</FormErrorMessage>
                  )}
                </FormControl>
              </GridItem>
              <GridItem>
                <FormControl
                  mt={4}
                  isInvalid={errors.department && touched.department}
                  color="#121212"
                >
                  <FormLabel htmlFor="department" fontSize={"16px"}>
                    Department
                  </FormLabel>
                  <Input
                    placeholder="Enter Here"
                    fontSize={"small"}
                    bg={"#F3F3F3"}
                    name="department"
                    focusBorderColor="#ffffff"
                    borderRadius={"8px"}
                    borderColor={"#FFFFFF"}
                    _placeholder={{ color: "#B4B1B1" }}
                    _hover={{ borderColor: "#FFFFFF" }}
                    type="text"
                    onBlur={handleBlur}
                    onChange={handleChange}
                    value={values?.department}
                  />
                  {touched.department && errors.department && (
                    <FormErrorMessage>{errors.department}</FormErrorMessage>
                  )}
                </FormControl>
              </GridItem>
              <GridItem>
                <FormControl
                  mt={4}
                  isInvalid={errors.employerName && touched.employerName}
                  color="#121212"
                >
                  <FormLabel htmlFor="employerName" fontSize={"16px"}>
                    Employer Name
                  </FormLabel>
                  <Input
                    placeholder="Enter Here"
                    fontSize={"small"}
                    bg={"#F3F3F3"}
                    name="employerName"
                    focusBorderColor="#ffffff"
                    borderRadius={"8px"}
                    borderColor={"#FFFFFF"}
                    _placeholder={{ color: "#B4B1B1" }}
                    _hover={{ borderColor: "#FFFFFF" }}
                    type="text"
                    onBlur={handleBlur}
                    onChange={handleChange}
                    value={values?.employerName}
                  />
                  {touched.employerName && errors.employerName && (
                    <FormErrorMessage>{errors.employerName}</FormErrorMessage>
                  )}
                </FormControl>
              </GridItem>
              <GridItem>
                <FormControl
                  mt={4}
                  isInvalid={
                    errors.employerPostCode && touched.employerPostCode
                  }
                  color="#121212"
                >
                  <FormLabel htmlFor="employerPostCode" fontSize={"16px"}>
                    Employer Post Code
                  </FormLabel>
                  <Input
                    placeholder="Enter Here"
                    fontSize={"small"}
                    bg={"#F3F3F3"}
                    name="employerPostCode"
                    focusBorderColor="#ffffff"
                    borderRadius={"8px"}
                    borderColor={"#FFFFFF"}
                    _placeholder={{ color: "#B4B1B1" }}
                    _hover={{ borderColor: "#FFFFFF" }}
                    type="text"
                    onBlur={handleBlur}
                    onChange={handleChange}
                    value={values?.employerPostCode}
                  />
                  {touched.employerPostCode && errors.employerPostCode && (
                    <FormErrorMessage>
                      {errors.employerPostCode}
                    </FormErrorMessage>
                  )}
                </FormControl>
              </GridItem>
              <GridItem colSpan={[1, 1, 2]}>
                <FormControl
                  mt={4}
                  isInvalid={errors.employerAddress && touched.employerAddress}
                  color="#121212"
                >
                  <FormLabel htmlFor="employerAddress" fontSize={"16px"}>
                    Employer Address
                  </FormLabel>
                  <Input
                    placeholder="Enter Here"
                    fontSize={"small"}
                    bg={"#F3F3F3"}
                    name="employerAddress"
                    focusBorderColor="#ffffff"
                    borderRadius={"8px"}
                    borderColor={"#FFFFFF"}
                    _placeholder={{ color: "#B4B1B1" }}
                    _hover={{ borderColor: "#FFFFFF" }}
                    type="text"
                    onBlur={handleBlur}
                    onChange={handleChange}
                    value={values?.employerAddress}
                  />
                  {touched.employerAddress && errors.employerAddress && (
                    <FormErrorMessage>
                      {errors.employerAddress}
                    </FormErrorMessage>
                  )}
                </FormControl>
              </GridItem>
              <GridItem>
                <FormControl
                  mt={4}
                  isInvalid={errors.businessPhone && touched.businessPhone}
                  color="#121212"
                >
                  <FormLabel htmlFor="businessPhone" fontSize={"16px"}>
                    Business Phone
                  </FormLabel>
                  <Input
                    placeholder="Enter Here"
                    fontSize={"small"}
                    bg={"#F3F3F3"}
                    name="businessPhone"
                    focusBorderColor="#ffffff"
                    borderRadius={"8px"}
                    borderColor={"#FFFFFF"}
                    _placeholder={{ color: "#B4B1B1" }}
                    _hover={{ borderColor: "#FFFFFF" }}
                    type="text"
                    onBlur={handleBlur}
                    onChange={handleChange}
                    value={values?.businessPhone}
                  />
                  {touched.businessPhone && errors.businessPhone && (
                    <FormErrorMessage>{errors.businessPhone}</FormErrorMessage>
                  )}
                </FormControl>
              </GridItem>
              <GridItem>
                <FormControl
                  mt={4}
                  isInvalid={errors.businessEmail && touched.businessEmail}
                  color="#121212"
                >
                  <FormLabel htmlFor="businessEmail" fontSize={"16px"}>
                    Business Email Address
                  </FormLabel>
                  <Input
                    placeholder="Enter Here"
                    fontSize={"small"}
                    bg={"#F3F3F3"}
                    name="businessEmail"
                    focusBorderColor="#ffffff"
                    borderRadius={"8px"}
                    borderColor={"#FFFFFF"}
                    _placeholder={{ color: "#B4B1B1" }}
                    _hover={{ borderColor: "#FFFFFF" }}
                    type="email"
                    onBlur={handleBlur}
                    onChange={handleChange}
                    value={values?.businessEmail}
                  />
                  {touched.businessEmail && errors.businessEmail && (
                    <FormErrorMessage>{errors.businessEmail}</FormErrorMessage>
                  )}
                </FormControl>
              </GridItem>
              <GridItem>
                <FormControl
                  mt={4}
                  isInvalid={errors.businesscountry && touched.businesscountry}
                  color="#121212"
                  fontFamily={"inter"}
                >
                  <FormLabel htmlFor="businesscountry" fontSize={"16px"}>
                    Country
                  </FormLabel>
                  <Input
                    name="businesscountry"
                    onBlur={handleBlur}
                    onChange={handleChange}
                    bg={"#F3F3F3"}
                    borderRadius={"8px"}
                    focusBorderColor="#ffffff"
                    borderColor={"#FFFFFF"}
                    placeholder="Select Here"
                    _hover={{ borderColor: "#FFFFFF" }}
                    _placeholder={{ color: "#B4B1B1" }}
                    value={values?.businesscountry}
                  />
                  {/* 
                    <option value='nigeria'>NIGERIA</option>
                    <option value='ghana'>Ghana</option> */}

                  {touched.businesscountry && errors.businesscountry && (
                    <FormErrorMessage>
                      {errors.businesscountry}
                    </FormErrorMessage>
                  )}
                </FormControl>
              </GridItem>
            </Grid>

            <Flex
              flexDirection={"column"}
              gap={2}
              mt={10}
              mb={5}
              fontWeight={"400"}
              fontSize={"16px"}
              lineHeight={"18.75px"}
              fontFamily={"roboto"}
            >
              <Text>
                PLEASE INDICATE WHICH ADDRESS WE SHOULD USE FOR COMMUNICATION
                (PLEASE TICK ONE)
              </Text>
              <Flex alignItems="center" gap={5} my={3}>
                <Checkbox
                  colorScheme="green"
                  name="communicationAddress"
                  value="Home"
                  onChange={() => setFieldValue("communicationAddress", "Home")}
                  isChecked={values.communicationAddress === "Home"}
                >
                  Home
                </Checkbox>
                <Checkbox
                  colorScheme="green"
                  ml={4}
                  name="communicationAddress"
                  value="Business"
                  onChange={() =>
                    setFieldValue("communicationAddress", "Business")
                  }
                  isChecked={values.communicationAddress === "Business"}
                >
                  Business
                </Checkbox>
              </Flex>
            </Flex>

            <Flex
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

export default StudtEducationInformationAppForm;