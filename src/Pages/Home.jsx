import React from 'react'
import Header from '../Components/Header.jsx'
import Service from '../Components/Service'
import TopRated from '../Components/TopRated.jsx'
import HowWork from '../Components/HowWork.jsx'
import UserFeedBack from '../Components/UserFeedBack.jsx'
import Footer from '../Components/Footer.jsx'

const Home = () => {
  return (
    <div>
      <Header/>
      <Service/>
      <TopRated/>
      <HowWork/>
      <UserFeedBack/>
      <Footer/>
    </div>
  )
}

export default Home
