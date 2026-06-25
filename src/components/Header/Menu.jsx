import { NavLink } from "react-router-dom";

function Menu() {
    const navItems = [
        { path: "/", label: "Home" },
        { path: "/menu", label: "Menu" },
        { path: "/about", label: "About Us" },
    ];

    return (
        <nav className="sticky top-0 z-50 bg-stone-950/95 px-5 py-4 text-amber-50 shadow-lg backdrop-blur md:px-12">
            <div className="mx-auto flex max-w-7xl flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <NavLink to="/" className="text-2xl font-bold tracking-widest md:text-3xl">
                    MORNING <span className="text-amber-300">COFFEE</span>
                </NavLink>

                <div className="flex flex-wrap items-center gap-3 text-sm font-semibold uppercase tracking-[0.18em] md:gap-7">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) =>
                                `transition-colors hover:text-amber-300 ${isActive ? "text-amber-300" : "text-amber-50"}`
                            }
                        >
                            {item.label}
                        </NavLink>
                    ))}

                    <NavLink to="/order" className="rounded-full bg-amber-300 px-4 py-2 text-stone-950 transition hover:bg-amber-200">
                        Order
                    </NavLink>
                </div>
            </div>
        </nav>
    );
}

export default Menu;
