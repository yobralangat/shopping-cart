import { NavLink } from "react-router-dom";
export function NavBar({ cartCount=0 }) {
  return (
    <header className="navbar-header">
      <div className="navbar-logo">
        <NavLink to="/">FakeShop</NavLink>
      </div>
      <nav className="navlinks">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/shop">Shop</NavLink>
        <NavLink to="/cart" className='cart-link'>Cart {cartCount > 0 && (<span className="cart-badge">{cartCount}</span>)}</NavLink>
      </nav>
    </header>
  );
}