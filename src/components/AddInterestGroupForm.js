import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setFormModal } from "../redux/slices/modalSlice";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import {
    Button,
    Text,
    Flex,
    FormControl,
    FormErrorMessage,
    FormLabel,
    Input,
    Alert,
    AlertIcon,
    AlertTitle,
    Switch,
    HStack,
} from "@chakra-ui/react";
import {
    createInterestGroup,
    updateInterestGroup,
    fetchInterestGroups,
} from "../redux/slices/interestGroupSlice";
import { setloadTost } from "../redux/slices/toastSlice";

const InterestGroupValidationSchema = Yup.object().shape({
    name: Yup.string().required("Interest Group name is required"),
    code: Yup.string().required("Interest Group code is required"),
    isActive: Yup.boolean(),
});

function AddInterestGroupForm() {
    const dispatch = useDispatch();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const errorsArray = Array.isArray(error) ? error : [error];

    const modal = useSelector((state) => state?.modal);
    const interestGroupData = useSelector((state) => state?.interestGroup);
    const editInterestGroup = interestGroupData?.editInterestGroup;

    const initialValues = {
        name: editInterestGroup?.name || "",
        code: editInterestGroup?.code || "",
        isActive: editInterestGroup?.isActive || true,
    };

    const handleSubmit = async (values) => {
        setLoading(true);
        setError("");

        try {
            let response;

            if (editInterestGroup?.id) {
                const payload = {
                    id: editInterestGroup.id,
                    name: values.name,
                    code: values.code,
                    isActive: values.isActive,
                };
                response = await dispatch(updateInterestGroup(payload));
            } else {
                const payload = {
                    name: values.name,
                    code: values.code,
                    isActive: values.isActive,
                };
                response = await dispatch(createInterestGroup(payload));
            }

            if (response?.payload?.isSuccess === true) {
                setError("");
                setLoading(false);
                dispatch(fetchInterestGroups());
                dispatch(setFormModal({ status: false }));
                dispatch(
                    setloadTost({
                        title: editInterestGroup?.id
                            ? "Interest Group Updated"
                            : "Interest Group Created",
                        description: editInterestGroup?.id
                            ? "Interest Group updated successfully"
                            : "Interest Group created successfully",
                        status: "success",
                        duration: 5000,
                        isClosable: true,
                        position: "top",
                    })
                );
            } else {
                setError(
                    response?.payload?.response?.data?.errors?.map((err) => err).join(", ") ||
                    response?.payload?.response?.data?.error?.description ||
                    "Failed to save interest group"
                );
                setLoading(false);
            }
        } catch (error) {
            setError(error?.message || "Failed to save interest group");
            setLoading(false);
        }
    };

    return (
        <Formik
            initialValues={initialValues}
            validationSchema={InterestGroupValidationSchema}
            onSubmit={handleSubmit}
            enableReinitialize
        >
            {({ errors, touched, values, setFieldValue }) => (
                <Form>
                    {error && errorsArray[0] && (
                        <Alert status="error" mb={4} borderRadius="md">
                            <AlertIcon />
                            <AlertTitle>{errorsArray[0]}</AlertTitle>
                        </Alert>
                    )}

                    <FormControl
                        isInvalid={errors.name && touched.name}
                        mb={4}
                        isRequired
                    >
                        <FormLabel>Interest Group Name</FormLabel>
                        <Input
                            name="name"
                            placeholder="Enter interest group name"
                            value={values.name}
                            onChange={(e) => setFieldValue("name", e.target.value)}
                        />
                        <FormErrorMessage>{errors.name}</FormErrorMessage>
                    </FormControl>

                    <FormControl
                        isInvalid={errors.code && touched.code}
                        mb={4}
                        isRequired
                    >
                        <FormLabel>Interest Code</FormLabel>
                        <Input
                            name="code"
                            placeholder="Enter interest code"
                            value={values.code}
                            onChange={(e) => setFieldValue("code", e.target.value)}
                        />
                        <FormErrorMessage>{errors.code}</FormErrorMessage>
                    </FormControl>

                    <FormControl mb={6}>
                        <FormLabel>Status</FormLabel>
                        <HStack>
                            <Switch
                                name="isActive"
                                isChecked={values.isActive}
                                onChange={(e) => setFieldValue("isActive", e.target.checked)}
                            />
                            <Text fontSize="sm" color="gray.600">
                                {values.isActive ? "Active" : "Inactive"}
                            </Text>
                        </HStack>
                    </FormControl>

                    <Flex gap={3} justify="flex-end" mt={6}>
                        <Button
                            variant="outline"
                            onClick={() => dispatch(setFormModal({ status: false }))}
                        >
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            colorScheme="blue"
                            isLoading={loading}
                        >
                            {editInterestGroup?.id ? "Update" : "Create"}
                        </Button>
                    </Flex>
                </Form>
            )}
        </Formik>
    );
}

export default AddInterestGroupForm;
