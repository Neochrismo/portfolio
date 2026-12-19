import React, { useEffect } from "react";
import { useFormik } from "formik";
import {
  Box,
  Button,
  Field,
  Heading,
  Input,
  NativeSelect,
  NativeSelectIndicator,
  Textarea,
  VStack,
} from "@chakra-ui/react";
import * as Yup from 'yup';
import FullScreenSection from "./FullScreenSection";
import useSubmit from "../Hook/useSubmitHook";
import { useAlertContext } from "../context/alertContext";
import { useColorModeValue } from "../components/color-mode";


const ContactMeSection = () => {
  const submitBg = useColorModeValue("teal.500", "teal.300");
  const submitHoverBg = useColorModeValue("teal.600", "teal.400");
  const submitColor = useColorModeValue("white", "gray.900");
  const borderColor = useColorModeValue("gray.300", "gray.600");
  const focusBorderColor = useColorModeValue("teal.500", "teal.300");
  const placeholderColor = useColorModeValue("gray.400", "gray.500");

  const { onOpen } = useAlertContext();
  const { isLoading, response, submit, clearResponse } = useSubmit();

  const formik = useFormik({
    initialValues: {
      firstName: "",
      email: "",
      type: "fullStack",
      comment: "",
      'form-name': 'contact',
      'bot-field': '',
    },
    onSubmit: async (values) => {
      // Sends all user data to backend endpoint (/contact)
      await submit("/contact", values);
    },
    validationSchema: Yup.object({
      firstName: Yup.string().required("Required"),
      email: Yup.string().email("Invalid email address").required("Required"),
      type: Yup.string().required("Required"),
      comment: Yup.string()
        .min(25, "Must be at least 25 characters")
        .required("Required"),
    }),
  });

  const { resetForm } = formik;
  useEffect(() => {
    if (!response) return;
    onOpen(response.type, response.message);
    if (response.type === "success") {
      resetForm();
    }
    clearResponse();
  }, [response, onOpen, resetForm, clearResponse]);

  return (
    <FullScreenSection
      gap={8}
      py={4}
    >
      <VStack w="100%" maxW="720px">
        <Heading as="h2" id="contactme-section" textAlign="center" size={{ base: "2xl", md: "3xl" }}>
          Contact me
        </Heading>
        <Box p={6} rounded="md" w="100%">
          <form onSubmit={formik.handleSubmit} name="contact" data-netlify="true">
            <input type="hidden" name="form-name" value="contact" />
            <input type="hidden" name="bot-field" {...formik.getFieldProps('bot-field')} />
            <VStack gap={4}>
              {/* Name Field */}
              <Field.Root invalid={!!formik.errors.firstName && formik.touched.firstName}>
                <Field.Label htmlFor="firstName">Name</Field.Label>
                <Input
                  id="firstName"
                  name="firstName"
                  borderColor={borderColor}
                  _placeholder={{ color: placeholderColor }}
                  _focus={{ borderColor: focusBorderColor, boxShadow: `0 0 0 1px ${focusBorderColor}` }}
                  placeholder="Your name"
                  type="text"
                  {...formik.getFieldProps("firstName")}
                />
                <Field.ErrorText>{formik.errors.firstName}</Field.ErrorText>
              </Field.Root>

              {/* Email Field */}
              <Field.Root invalid={!!formik.errors.email && formik.touched.email}>
                <Field.Label htmlFor="email">Email Address</Field.Label>
                <Input
                  id="email"
                  name="email"
                  borderColor={borderColor}
                  _placeholder={{ color: placeholderColor }}
                  _focus={{ borderColor: focusBorderColor, boxShadow: `0 0 0 1px ${focusBorderColor}` }}
                  placeholder="Your email"
                  type="email"
                  {...formik.getFieldProps("email")}
                />
                <Field.ErrorText>{formik.errors.email}</Field.ErrorText>
              </Field.Root>

              {/* Enquiry Type Field */}
              <Field.Root invalid={!!formik.errors.type && formik.touched.type}>
                <Field.Label htmlFor="type">Type of enquiry</Field.Label>
                <NativeSelect.Root>
                  <NativeSelect.Field
                    id="type"
                    name="type"
                    borderColor={borderColor}
                    {...formik.getFieldProps("type")}
                  >
                    <option value="fullStack">End-to-End Full-Stack Application</option>
                    <option value="frontend">Frontend Development & UI/UX</option>
                    <option value="backend">Backend API & Database Architecture</option>
                    <option value="devops">DevOps, Cloud Hosting & Deployment</option>
                    <option value="consulting">Code Review & Technical Consulting</option>
                    <option value="other">Other</option>
                  </NativeSelect.Field>
                  <NativeSelectIndicator />
                </NativeSelect.Root>
                <Field.ErrorText>{formik.errors.type}</Field.ErrorText>
              </Field.Root>

              {/* Message / Comment Field */}
              <Field.Root invalid={!!formik.errors.comment && formik.touched.comment}>
                <Field.Label htmlFor="comment">Your message</Field.Label>
                <Textarea
                  id="comment"
                  name="comment"
                  height={250}
                  borderColor={borderColor}
                  _placeholder={{ color: placeholderColor }}
                  _focus={{ borderColor: focusBorderColor, boxShadow: `0 0 0 1px ${focusBorderColor}` }}
                  placeholder="Please describe your project requirements or how I can help..."
                  {...formik.getFieldProps("comment")}
                />
                <Field.ErrorText>{formik.errors.comment}</Field.ErrorText>
              </Field.Root>

              {/* Submit Button */}
              <Button
                type="submit"
                backgroundColor={submitBg}
                color={submitColor}
                width="full"
                disabled={!formik.isValid || formik.isSubmitting || isLoading}
                loading={isLoading}
                loadingText="Sending..."
                _hover={{ bg: submitHoverBg }}
              >
                Submit
              </Button>
            </VStack>
          </form>
        </Box>
      </VStack>
    </FullScreenSection>
  );
};

export default ContactMeSection;