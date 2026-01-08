
import { useEffect } from "react";
import {
  Box,
  Button,
  Flex,
  FormControl,
  FormErrorMessage,
  FormLabel,
  Grid,
  GridItem,
  Input,
  Select,
} from "@chakra-ui/react";
import { Formik, Form } from "formik";
import { useDispatch, useSelector } from "react-redux";
import { fetchAllChapters  } from "../redux/slices/chapterSlice";
import { fetchAllInterestGroups } from "../redux/slices/interestGroupSlice";

const CorporateOrganizationForm = ({ handleNext }) => {
  const dispatch = useDispatch();

 
  const allChapters = useSelector((state) => state?.chapter?.allChapters?.data || []);
  const allChaptersLoading = useSelector((state) => state?.chapter?.allChaptersLoading);

  const allInterestGroups = useSelector(
    (state) => state?.interestGroup?.allInterestGroups?.data || []
  );
  const allInterestGroupsLoading = useSelector(
    (state) => state?.interestGroup?.allInterestGroupsLoading
  );

  useEffect(() => {
    dispatch(fetchAllChapters());
    dispatch(fetchAllInterestGroups());
  }, [dispatch]);

  const initialValues = {
    corporateInfo: {
      nameOfOrganzation: "",
      address: "",
      state: "",
      city: "",
      postalAddress: "",
      phoneNumber: "",
      emailAddress: "",
      typeOfBussiness: "",
      productOrService: "",
      annualTurnover: 0,
      noOfEmployees: 0,
      faxNo: 0,
      yearOfIncorporation: "",
      rcNo: 0,
      liability: "",
      itInterestArea: 0,
      chapterId: "",
      interestGroupId: "",
    },
  };

  const handleSubmit = (values) => {
    handleNext(values);
  };

  return (
    <Box p={5} bg="#fff" borderRadius="md" boxShadow="md">
      <Formik initialValues={initialValues} onSubmit={handleSubmit}>
        {({ values, errors, touched, handleBlur, handleChange }) => (
          <Form>
            <Grid
              templateColumns={{ base: "1fr", md: "repeat(3, 1fr)" }}
              gap={4}
              mt={5}
              w={"98%"}
            >
              {/* Text/Number Input Fields */}
              {[
                { name: "nameOfOrganzation", label: "Organization Name" },
                { name: "address", label: "Office Address" },
                { name: "state", label: "State" },
                { name: "city", label: "City" },
                { name: "postalAddress", label: "Postal Address" },
                { name: "phoneNumber", label: "Phone Number" },
                { name: "emailAddress", label: "Email Address", type: "email" },
                { name: "typeOfBussiness", label: "Type of Business" },
                { name: "productOrService", label: "Product or Service" },
                {
                  name: "annualTurnover",
                  label: "Annual Turnover",
                  type: "number",
                },
                {
                  name: "noOfEmployees",
                  label: "Number of Employees",
                  type: "number",
                },
                { name: "faxNo", label: "Fax Number", type: "number" },
                { name: "yearOfIncorporation", label: "Year of Incorporation" },
                { name: "rcNo", label: "CAC Number", type: "number" },
                { name: "liability", label: "Liability Type" },
                
              ].map(({ name, label, type = "text" }) => (
                <GridItem key={name}>
                  <FormControl
                    isInvalid={
                      errors?.corporateInfo?.[name] &&
                      touched?.corporateInfo?.[name]
                    }
                  >
                    <FormLabel fontSize="16px">{label}</FormLabel>
                    <Input
                      name={`corporateInfo.${name}`}
                      placeholder="Enter Here"
                      type={type}
                      fontSize="small"
                      bg="#F3F3F3"
                      borderRadius="8px"
                      focusBorderColor="#ffffff"
                      borderColor="#FFFFFF"
                      _placeholder={{ color: "#B4B1B1" }}
                      _hover={{ borderColor: "#FFFFFF" }}
                      onBlur={handleBlur}
                      onChange={handleChange}
                      value={values.corporateInfo[name]}
                    />
                    <FormErrorMessage>
                      {errors?.corporateInfo?.[name]}
                    </FormErrorMessage>
                  </FormControl>
                </GridItem>
              ))}

              {/* Chapter Select Field */}
              <GridItem>
                <FormControl
                  isInvalid={
                    errors?.corporateInfo?.chapterId &&
                    touched?.corporateInfo?.chapterId
                  }
                >
                  <FormLabel fontSize="16px">Chapter</FormLabel>
                  <Select
                    name="corporateInfo.chapterId"
                    placeholder="Select a chapter"
                    fontSize="small"
                    bg="#F3F3F3"
                    borderRadius="8px"
                    focusBorderColor="#ffffff"
                    borderColor="#FFFFFF"
                    _placeholder={{ color: "#B4B1B1" }}
                    _hover={{ borderColor: "#FFFFFF" }}
                    onBlur={handleBlur}
                    onChange={handleChange}
                    value={values.corporateInfo.chapterId}
                    isDisabled={allChaptersLoading}
                  >
                    {allChapters?.map((chapter) => (
                      <option key={chapter.id} value={chapter.id}>
                        {chapter.name}
                      </option>
                    ))}
                  </Select>
                  <FormErrorMessage>
                    {errors?.corporateInfo?.chapterId}
                  </FormErrorMessage>
                </FormControl>
              </GridItem>

              {/* Interest Group Select Field */}
              <GridItem>
                <FormControl
                  isInvalid={
                    errors?.corporateInfo?.interestGroupId &&
                    touched?.corporateInfo?.interestGroupId
                  }
                >
                  <FormLabel fontSize="16px">Interest Group</FormLabel>
                  <Select
                    name="corporateInfo.interestGroupId"
                    placeholder="Select an interest group"
                    fontSize="small"
                    bg="#F3F3F3"
                    borderRadius="8px"
                    focusBorderColor="#ffffff"
                    borderColor="#FFFFFF"
                    _placeholder={{ color: "#B4B1B1" }}
                    _hover={{ borderColor: "#FFFFFF" }}
                    onBlur={handleBlur}
                    onChange={handleChange}
                    value={values.corporateInfo.interestGroupId}
                    isDisabled={allInterestGroupsLoading}
                  >
                    {allInterestGroups?.map((group) => (
                      <option key={group.id} value={group.id}>
                        {group.name}
                      </option>
                    ))}
                  </Select>
                  <FormErrorMessage>
                    {errors?.corporateInfo?.interestGroupId}
                  </FormErrorMessage>
                </FormControl>
              </GridItem>
            </Grid>

            <Flex justifyContent="center" gap={6} mt={10}>
              <Button bg="#A6A6A6" color="#FFFFFF" w="200px">
                Cancel
              </Button>
              <Button bg="#23A455CC" color="#FFFFFF" w="200px" type="submit">
                Next
              </Button>
            </Flex>
          </Form>
        )}
      </Formik>
    </Box>
  );
};

export default CorporateOrganizationForm;