import React from 'react';
import Header from '../Header/Header';
import Brand from '../Brand/Brand';
import Services from '../Services/Services';
import AboutProcess from '../AboutProcess/AboutProcess';
import SampleWork from '../SampleWork/SampleWork';
import Packages from '../Packages/Packages';
import ClientsFeedback from '../ClientsFeedback/ClientsFeedback';
import FAQ from '../FAQ/FAQ';
import Form from '../Form/Form';

const Home = () => {
  return (
    <div>
      <Header />
      <main>
        <Brand />
        <Services />
        <AboutProcess />
        <SampleWork />
        <Packages />
        <ClientsFeedback />
        <FAQ />
      </main>
      <Form />
    </div>
  );
};

export default Home;
