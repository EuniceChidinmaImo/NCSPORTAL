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
    createInterestArea,
    updateInterestArea,
    fetchInterestAreas,
} from "../redux/slices/interestAreaSlice";
import { setloadTost } from "../redux/slices/toastSlice";

const InterestAreaValidationSchema = Yup.object().shape({
    name: Yup.string().required("Interest Area name is required"),
    isActive: Yup.boolean(),
});

function AddInterestAreaForm() {
    const dispatch = useDispatch();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const errorsArray = Array.isArray(error) ? error : [error];

    const modal = useSelector((state) => state?.modal);
    const interestAreaData = useSelector((state) => state?.interestArea);
    const editInterestArea = interestAreaData?.editInterestArea;

    const initialValues = {
        name: editInterestArea?.name || "",
        isActive: editInterestArea?.isActive || true,
    };

    const handleSubmit = async (values) => {
        setLoading(true);
        setError("");

        try {
            let response;

            if (editInterestArea?.id) {
                const payload = {
                    id: editInterestArea.id,
                    name: values.name,
                    isActive: values.isActive,
                };
                response = await dispatch(updateInterestArea(payload));
            } else {
                const payload = {
                    name: values.name,
                    isActive: values.isActive,
                };
                response = await dispatch(createInterestArea(payload));
            }

            if (response?.payload?.isSuccess === true) {
                setError("");
                setLoading(false);
                dispatch(fetchInterestAreas());
                dispatch(setFormModal({ status: false }));
                dispatch(
                    setloadTost({
                        title: editInterestArea?.id
                            ? "Interest Area Updated"
                            : "Interest Area Created",
                        description: editInterestArea?.id
                            ? "Interest Area updated successfully"
                            : "Interest Area created successfully",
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
                    "Failed to save interest area"
                );
                setLoading(false);
            }
        } catch (error) {
            setError(error?.message || "Failed to save interest area");
            setLoading(false);
        }
    };

    return (
        <Formik
            initialValues={initialValues}
            validationSchema={InterestAreaValidationSchema}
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
                        <FormLabel>Interest Area Name</FormLabel>
                        <Input
                            name="name"
                            placeholder="Enter interest area name"
                            value={values.name}
                            onChange={(e) => setFieldValue("name", e.target.value)}
                        />
                        <FormErrorMessage>{errors.name}</FormErrorMessage>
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
                            {editInterestArea?.id ? "Update" : "Create"}
                        </Button>
                    </Flex>
                </Form>
            )}
        </Formik>
    );
}

export default AddInterestAreaForm;
