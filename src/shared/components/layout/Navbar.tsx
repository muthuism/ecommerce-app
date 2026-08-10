import { Link } from "react-router-dom";

import { useAppDispatch, useAppSelector } from "@/app/hooks";

import { logout } from "@/features/auth/store/authSlice";
import { setTheme } from "@/features/theme/store/themeSlice";

const Navbar = () => {
  const dispatch = useAppDispatch();

  const items = useAppSelector((state) => state.cart.items);

  const user = useAppSelector((state) => state.auth.user);

  const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated);

  const wishlistItems = useAppSelector((state) => state.wishlist.items);

  const currentTheme = useAppSelector((state) => state.theme.currentTheme);

  const cartCount = items.reduce((total, item) => total + item.quantity, 0);

  return (
    <nav
      className="
   navbar
   sticky
   top-0
   z-50
   border-b
   backdrop-blur-md
   "
    >
      {" "}
      <div
        className="
     container-wrapper
     flex
     items-center
     justify-between
     py-4
     "
      >
        {/* Logo */}{" "}
        <Link
          to="/"
          className="
       text-2xl
       font-extrabold
       tracking-wide
       "
        >
          🛒 WindCart{" "}
        </Link>
        {/* Right Menu */}
        <div
          className="
      flex
      items-center
      gap-4
      "
        >
          <Link
            to="/products"
            className="
        text-slate-300
        transition
        hover:text-white
        "
          >
            Products
          </Link>

          <Link
            to="/wishlist"
            className="
        text-slate-300
        transition
        hover:text-white
        "
          >
            Wishlist ({wishlistItems.length})
          </Link>

          <Link
            to="/cart"
            className="
        rounded-full
        bg-blue-600
        px-4
        py-2
        text-sm
        font-medium
        text-white
        "
          >
            Cart ({cartCount})
          </Link>

          {/* Theme Selector */}
          <select
            value={currentTheme}
            onChange={(e) =>
              dispatch(
                setTheme(
                  e.target.value as
                    | "default"
                    | "diwali"
                    | "christmas"
                    | "summer",
                ),
              )
            }
            className="select"
          >
            <option value="default">Default</option>

            <option value="diwali">Diwali</option>

            <option value="christmas">Christmas</option>

            <option value="summer">Summer</option>
          </select>

          {isAuthenticated ? (
            <>
              <span
                className="
            rounded-full
            bg-slate-800
            px-4
            py-2
            text-sm
            "
              >
                👋 {user?.name}
              </span>

              <button
                type="button"
                className="btn btn-danger"
                onClick={() => dispatch(logout())}
              >
                Logout
              </button>
            </>
          ) : (
            <Link to="/login" className="btn btn-primary">
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
