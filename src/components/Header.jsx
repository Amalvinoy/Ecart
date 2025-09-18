import React from 'react'
import { Navbar, NavbarBrand, NavbarCollapse, NavbarLink, NavbarToggle } from "flowbite-react";
import { Link } from 'react-router-dom';
import { FaHome, FaInfoCircle, FaShoppingCart, FaTags, FaPhone } from 'react-icons/fa';

function Header() {
  return (
    <Navbar fluid rounded className="bg-gray-800 shadow-lg">
      <NavbarBrand as={Link} to="/">
        <img src="/favicon.svg" className="mr-3 h-8 sm:h-10" alt="ECart Logo" />
        <span className="self-center whitespace-nowrap text-2xl font-bold text-white">ECart</span>
      </NavbarBrand>
      <NavbarToggle />
      <NavbarCollapse>
        <NavbarLink as={Link} to="/" className="flex items-center gap-2 text-white hover:text-yellow-400" active>
          <FaHome /> Home
        </NavbarLink>
        <NavbarLink as={Link} to="/about" className="flex items-center gap-2 text-white hover:text-yellow-400">
          <FaInfoCircle /> About
        </NavbarLink>
        <NavbarLink as={Link} to="/products" className="flex items-center gap-2 text-white hover:text-yellow-400">
          <FaShoppingCart /> Products
        </NavbarLink>
        <NavbarLink as={Link} to="/offers" className="flex items-center gap-2 text-white hover:text-yellow-400">
          <FaTags /> Offers
        </NavbarLink>
        <NavbarLink as={Link} to="/contact" className="flex items-center gap-2 text-white hover:text-yellow-400">
          <FaPhone /> Contact
        </NavbarLink>
      </NavbarCollapse>
    </Navbar>
  )
}

export default Header
