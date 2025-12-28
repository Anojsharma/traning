import React from 'react';
import { Zap, Droplets, Car, Shirt, Paintbrush, Hammer } from 'lucide-react';

export const services = [
  { 
    id: 1, 
    name: 'Electrician', 
    icon: <Zap className="w-8 h-8 text-slate-700" /> 
  },
  { 
    id: 2, 
    name: 'Plumber', 
    icon: <Droplets className="w-8 h-8 text-slate-700" /> 
  },
  { 
    id: 3, 
    name: 'Car Wash', 
    icon: <Car className="w-8 h-8 text-slate-700" /> 
  },
  { 
    id: 4, 
    name: 'Tailor', 
    icon: <Shirt className="w-8 h-8 text-slate-700" /> 
  },
  { 
    id: 5, 
    name: 'Painter', 
    icon: <Paintbrush className="w-8 h-8 text-slate-700" /> 
  },
  { 
    id: 6, 
    name: 'Carpenter', 
    icon: <Hammer className="w-8 h-8 text-slate-700" /> 
  },
];


export const TopRatedProviders = [
  {
      name: "John Smith",
      profession: "Electrician",
      rating: 4.9,
      reviews: 127,
      price: "$45/hr",
    },
    {
      name: "Sarah Johnson",
      profession: "Plumber",
      rating: 4.8,
      reviews: 89,
      price: "$55/hr",
    },
    {
      name: "Mike Davis",
      profession: "Car Wash",
      rating: 5.0,
      reviews: 203,
      price: "$30/service",
    },
    {
      name: "Emma Wilson",
      profession: "Tailor",
      rating: 4.9,
      reviews: 156,
      price: "$40/hr",
    },
]

export const testimonials = [
   {
      id: 1,
      name: "Alex Thompson",
      role: "Homeowner",
      content: "Found an amazing electrician within minutes. The booking process was smooth and the service was excellent!",
      rating: 5,
    },
    {
  id: 2,
  name: "Sarah Williams",
  role: "Apartment Owner",
  content: "The plumber arrived on time and fixed the issue quickly. Very professional service!",
  rating: 4,
},
{
  id: 3,
  name: "Rohit Sharma",
  role: "Business Owner",
  content: "Booked an AC technician easily. Transparent pricing and great customer support.",
  rating: 5,
},
{
  id: 4,
  name: "Emily Johnson",
  role: "Tenant",
  content: "The cleaning service was top-notch. My house looks brand new now!",
  rating: 5,
},
{
  id: 5,
  name: "Amit Verma",
  role: "Homeowner",
  content: "Carpenter did an excellent job with my furniture. Highly recommended!",
  rating: 4,
},
{
  id: 6,
  name: "Daniel Brown",
  role: "Office Manager",
  content: "Quick and reliable electrical service for our office. Will use again.",
  rating: 5,
},
{
  id: 7,
  name: "Priya Mehta",
  role: "Flat Owner",
  content: "Very easy to book services and the professional was polite and skilled.",
  rating: 4,
},
{
  id: 8,
  name: "Michael Scott",
  role: "Homeowner",
  content: "Customer service was responsive and the technician solved the issue efficiently.",
  rating: 5,
},
{
  id: 9,
  name: "Neha Kapoor",
  role: "Working Professional",
  content: "Saved me a lot of time. The service quality exceeded my expectations.",
  rating: 5,
},
{
  id: 10,
  name: "Chris Evans",
  role: "Villa Owner",
  content: "Smooth experience from booking to completion. Very satisfied!",
  rating: 4,
},
{
  id: 11,
  name: "Anjali Singh",
  role: "Homeowner",
  content: "Affordable pricing and skilled professionals. Definitely using again.",
  rating: 5,
},

]