import React from "react";
import Header from "./components/Header";
import Nav from "./components/Nav";
import BookingForm from "./components/BookingForm";
import Footer from "./components/Footer";
import "./style.css";

function App() {
  return (
    <>
      <Header />
      <Nav />

      <main>
        <section className="hero">
          <h1>Little Lemon Booking</h1>
          <p>Reserve your table quickly and easily.</p>
        </section>

        <BookingForm />
      </main>

      <Footer />
    </>
  );
}

export default App;