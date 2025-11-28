// src/pages/Home.js
import React from 'react'
import Header from '../components/Header'
import Login from '../components/Login'
import Signup from '../components/Signup'
import ProductCard from '../components/ProductCard'

import sony from '../images/sony.jpg'
import airpods from '../images/airpods.jpg'
import watch from '../images/watch.jpg'
import mouse from '../images/mouse.jpg'
import iphone from '../images/iphone.jpg'
import macbook from '../images/macbook.jpg'
import bose from '../images/bose.jpg'
import dell from '../images/dell.jpg'

const featuredProducts = [
  { id: 1, name: "Sony WH-1000XM5 Wireless Headphone", price: 28999, image: sony },
  { id: 2, name: "Apple AirPods Pro (2nd Gen)", price: 24999, image: airpods },
  { id: 3, name: "Samsung Galaxy Watch 6", price: 27999, image: watch },
  { id: 4, name: "Logitech MX Master 3S Mouse", price: 8999, image: mouse },
  { id: 5, name: "iPhone 15 Pro Max", price: 159999, image: iphone },
  { id: 6, name: "MacBook Air M2", price: 114999, image: macbook },
  { id: 7, name: "Bose QuietComfort Earbuds II", price: 22999, image: bose },
  { id: 8, name: "Dell XPS 13 (2024)", price: 129999, image: dell },
]

export default function Home() {
  return (
    <>
      <Header />

      <main className="container">
        <section className="hero-section">
          <h1 className="page-title">Best Deals Today!</h1>
        </section>

        <section className="products-section">
          <div className="products-grid">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                name={product.name}
                price={product.price}
                image={product.image}
              />
            ))}
          </div>
        </section>
      </main>

      <Login />
      <Signup />
    </>
  )
}