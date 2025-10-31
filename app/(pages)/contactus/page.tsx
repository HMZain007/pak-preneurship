"use client";
import React from 'react'
import HeroSection from './components/HeroSection'

// import ContactUsForm from './components/ContactUsForm'
import FaqSection from './components/FaqSection'
import { useForm, FormProvider } from "react-hook-form";
import ContactForm from './components/ContactForm';

const Page = () => {
    const methods = useForm();

  return (
    <FormProvider {...methods}>
      <>
        <HeroSection />
<ContactForm/>
        {/* <ContactUsForm /> */}
        <FaqSection />
      </>
    </FormProvider>
  );
}

export default Page
