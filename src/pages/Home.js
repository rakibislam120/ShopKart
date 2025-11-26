// src/pages/Home.js  ← পুরোটা মুছে এটা বসা
import React from 'react'
import Header from '../components/Header'
import Login from '../components/Login'
import Signup from '../components/Signup'
import ProductCard from '../components/ProductCard'

// তোর ইমেজের নাম যেভাবে রেখেছিস, সেই অনুযায়ী চেঞ্জ করিস
import sony from '../images/sony.jpg'          // ← তোর ফাইলের নাম
import airpods from '../images/airpods.jpg'
import watch from '../images/watch.jpg'
import mouse from '../images/mouse.jpg'
import iphone from '../images/iphone.jpg'
import macbook from '../images/macbook.jpg'
import bose from '../images/bose.jpg'
import dell from '../images/dell.jpg'

export default function Home() {
  const dummyProducts = [
    { id: 1, name: "Sony WH-1000XM5 Headphone", price: 28999, image: sony },
    { id: 2, name: "Apple AirPods Pro 2", price: 24999, image: airpods },
    { id: 3, name: "Samsung Galaxy Watch 6", price: 27999, image: watch },
    { id: 4, name: "Logitech MX Master 3S", price: 8999, image: mouse },
    { id: 5, name: "iPhone 15 Pro Max", price: 159999, image: iphone },
    { id: 6, name: "MacBook Air M2", price: 114999, image: macbook },
    { id: 7, name: "Bose QuietComfort Earbuds", price: 22999, image: bose },
    { id: 8, name: "Dell XPS 13 Laptop", price: 129999, image: dell },
  ]

  return (
    <>
      <Header />
      <div className="container">
        <h1 className="welcome-text">Best Deals Today!</h1>
        <div className="products-grid">
          {dummyProducts.map(product => (
            <ProductCard
              key={product.id}
              name={product.name}
              price={product.price}
              image={product.image}
            />
          ))}
        </div>
      </div>
      <Login />
      <Signup />
    </>
  )
}