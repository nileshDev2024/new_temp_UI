import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './component/Navbar.jsx'
import Hero from './component/Hero.jsx'
import Features from './component/Features.jsx'
import FollowUpSection from './component/FollowUpSection.jsx'
import SmartSolutionsSection from './component/SmartSolutionsSection.jsx'
import AddTemplateSection from './component/AddTemplateSection.jsx'
// import AddEnquirySection from './component/AddEnquirySection.jsx'
import AddEnquiryAndGroupSection from './component/AddEnquirySection.jsx'
import DashboardHeroSection from './component/DashboardHeroSection.jsx'
import ReportingSection from './component/ReportingSection.jsx'
import VisaInfoSection from './component/VisaInfoSection.jsx'
import CombinedHistorySection from './component/CombinedHistorySection.jsx'
import FaqSection from './component/FaqSection.jsx'
import CtaStartSection from './component/CtaStartSection.jsx'
import Footer from './component/Footer.jsx'
import ChatWidget from './component/ChatWidget.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
<Navbar/>
<Hero/>
<Features/>
<FollowUpSection/>
<SmartSolutionsSection/>
<AddTemplateSection/>s
<AddEnquiryAndGroupSection/>
<DashboardHeroSection/>
<ReportingSection/>
<VisaInfoSection/>
<CombinedHistorySection/>
<FaqSection/>
<CtaStartSection/>
<Footer/>
<ChatWidget/>
    </>
  )
}

export default App
