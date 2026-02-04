import React from "react";
import { Link } from "react-router-dom";
import img from "../assets/icons8-shopping-cart-30.png";
const Header = () => {
  return (
    <div className="bg-gray-300 flex flex-col justify-center items-center py-4">
      <nav className="w-full text-white ">
        <ul className="flex justify-around items-center mb-4">
          <h1 className="text-black">Tienda De Moda</h1>
          <li>
            <Link to="/" className="">
              Inicio
            </Link>
          </li>
          <li>Hombre</li>
          <li>Mujer</li>
          <li>Ofertas</li>
          <li>
            <Link to="/Blog" className="list-none">
              <img src={img} />
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default Header;
