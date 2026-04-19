import React from 'react'
import Card from './component/Card'

const App = () => {
  const jobCards = [
  {
    profile: "https://comicvine.gamespot.com/a/uploads/scale_small/11174/111743204/9372918-invincibleironman%231vol5kaelngu.jpg",
    name: "Amit Sharma",
    post: "Frontend Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    tag3: "Remote",
    tag4: "React",
    info: "Works on UI development using modern JavaScript frameworks.",
    pay: "$20/hr"
  },
  {
    profile: "https://comicvine.gamespot.com/a/uploads/scale_small/11184/111843102/9520871-thor.jpg",
    name: "Neha Verma",
    post: "UI/UX Designer",
    tag1: "Part Time",
    tag2: "Mid Level",
    tag3: "Onsite",
    tag4: "+3",
    info: "Designs user-friendly interfaces and improves user experience.",
    pay: "$18/hr"
  },
  {
    profile: "https://comicvine.gamespot.com/a/uploads/scale_small/12/124259/9213988-rco023_1703686783.jpg",
    name: "Rahul Singh",
    post: "Backend Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    tag3: "Remote",
    tag4: "+7",
    info: "Handles server-side logic and database management.",
    pay: "$30/hr"
  },
  {
    profile: "https://comicvine.gamespot.com/a/uploads/scale_small/1/14487/5299862-wasp.jpg",
    name: "Priya Gupta",
    post: "Data Analyst",
    tag1: "Internship",
    tag2: "Entry Level",
    tag3: "Hybrid",
    tag4: "+3",
    info: "Analyzes data to generate insights for business decisions.",
    pay: "$15/hr"
  },
  {
    profile: "https://comicvine.gamespot.com/a/uploads/scale_small/1/15776/9971293-hulk.jpg",
    name: "Arjun Patel",
    post: "Full Stack Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    tag3: "Remote",
    tag4: "+10",
    info: "Builds both frontend and backend of web applications.",
    pay: "$25/hr"
  }
];
  return (
    <div className='parent'>
      {jobCards.map(function(elem){
        return <Card profile = {elem.profile} name = {elem.name} post = {elem.post} tag1 = {elem.tag1} tag2 = {elem.tag2} tag3 = {elem.tag3} tag4 = {elem.tag4} info = {elem.info} pay = {elem.pay} />
      })}
    </div>
  )
}

export default App

