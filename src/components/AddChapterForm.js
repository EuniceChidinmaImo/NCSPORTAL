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
    createChapter,
    updateChapter,
    fetchChapters,
} from "../redux/slices/chapterSlice";
import { setloadTost } from "../redux/slices/toastSlice";

const ChapterValidationSchema = Yup.object().shape({
    name: Yup.string().required("Chapter name is required"),
    state: Yup.string().required("State is required"),
    isActive: Yup.boolean(),
});

function AddChapterForm() {
    const dispatch = useDispatch();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const errorsArray = Array.isArray(error) ? error : [error];

    const modal = useSelector((state) => state?.modal);
    const chapterData = useSelector((state) => state?.chapter);
    const editChapter = chapterData?.editChapter;

    const initialValues = {
        name: editChapter?.name || "",
        state: editChapter?.state || "",
        isActive: editChapter?.isActive || true,
    };

    const handleSubmit = async (values) => {
        setLoading(true);
        setError("");

        try {
            let response;

            if (editChapter?.id) {
                const payload = {
                    id: editChapter.id,
                    name: values.name,
                    state: values.state,
                    isActive: values.isActive,
                };
                response = await dispatch(updateChapter(payload));
            } else {
                const payload = {
                    name: values.name,
                    state: values.state,
                    isActive: values.isActive,
                };
                response = await dispatch(createChapter(payload));
            }

            if (response?.payload?.isSuccess === true) {
                setError("");
                setLoading(false);
                dispatch(fetchChapters());
                dispatch(setFormModal({ status: false }));
                dispatch(
                    setloadTost({
                        title: editChapter?.id ? "Chapter Updated" : "Chapter Created",
                        description: editChapter?.id
                            ? "Chapter updated successfully"
                            : "Chapter created successfully",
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
                    "Failed to save chapter"
                );
                setLoading(false);
            }
        } catch (error) {
            setError(error?.message || "Failed to save chapter");
            setLoading(false);
        }
    };

    return (
        <Formik
            initialValues={initialValues}
            validationSchema={ChapterValidationSchema}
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
                        <FormLabel>Chapter Name</FormLabel>
                        <Input
                            name="name"
                            placeholder="Enter chapter name"
                            value={values.name}
                            onChange={(e) => setFieldValue("name", e.target.value)}
                        />
                        <FormErrorMessage>{errors.name}</FormErrorMessage>
                    </FormControl>

                    <FormControl
                        isInvalid={errors.state && touched.state}
                        mb={4}
                        isRequired
                    >
                        <FormLabel>State</FormLabel>
                        <Input
                            name="state"
                            placeholder="Enter state"
                            value={values.state}
                            onChange={(e) => setFieldValue("state", e.target.value)}
                        />
                        <FormErrorMessage>{errors.state}</FormErrorMessage>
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
                            {editChapter?.id ? "Update" : "Create"}
                        </Button>
                    </Flex>
                </Form>
            )}
        </Formik>
    );
}

export default AddChapterForm;
