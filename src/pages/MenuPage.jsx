import { Link } from "react-router-dom";
import coffeeOne from "../assets/images/coffee-1.jpg";
import coffeeTwo from "../assets/images/coffee-2.jpg";
import coffeeThree from "../assets/images/coffee-3.jpg";

const coffeeMenu = [
    {
        name: "House Espresso",
        price: "$3.20",
        image: coffeeOne,
        description: "Short, rich, and clean with dark chocolate notes.",
        tags: ["classic", "strong"],
    },
    {
        name: "Velvet Latte",
        price: "$4.80",
        image: coffeeTwo,
        description: "Double espresso with silky milk and a soft crema finish.",
        tags: ["smooth", "popular"],
    },
    {
        name: "Caramel Cloud Cappuccino",
        price: "$5.40",
        image: coffeeThree,
        description: "Foamed milk, caramel, cinnamon, and a balanced espresso base.",
        tags: ["sweet", "seasonal"],
    },
    {
        name: "Slow Cold Brew",
        price: "$4.90",
        image: "/visitUs-coffee-1.jpg",
        description: "Steeped overnight, poured over ice, naturally sweet.",
        tags: ["iced", "fresh"],
    },
    {
        name: "Maple Mocha",
        price: "$5.60",
        image: "/visitUs-coffee-2.jpg",
        description: "Cocoa, maple syrup, espresso, and steamed milk.",
        tags: ["warm", "dessert"],
    },
    {
        name: "Citrus Tonic Espresso",
        price: "$5.20",
        image: "/visitUs-coffee-3.jpg",
        description: "Espresso over tonic with orange peel and ice.",
        tags: ["sparkling", "bright"],
    },
];

const bakeryMenu = [
    ["Butter croissant", "$3.50"],
    ["Cinnamon roll", "$4.20"],
    ["Lemon loaf slice", "$3.90"],
    ["Chocolate brownie", "$4.40"],
];

function MenuPage() {
    return (
        <main>
            <section className="bg-stone-950 text-amber-50">
                <div className="section-shell grid gap-10 md:grid-cols-[1.1fr_0.9fr] md:items-center">
                    <div>
                        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-amber-300">Menu</p>
                        <h1 className="mt-4 max-w-3xl text-5xl font-black md:text-6xl">Coffee made for real mornings</h1>
                        <p className="mt-6 max-w-2xl text-lg leading-8 text-amber-50/75">
                            Choose from house favorites, seasonal drinks, and handmade bakery treats. Prefer something personal? Build your own cup in the order creator.
                        </p>
                    </div>

                    <div className="rounded-lg border border-amber-100/20 bg-amber-50/10 p-6">
                        <h2 className="text-2xl">Bakery counter</h2>
                        <div className="mt-5 grid gap-4">
                            {bakeryMenu.map(([name, price]) => (
                                <div key={name} className="flex items-center justify-between border-b border-amber-50/15 pb-3">
                                    <span>{name}</span>
                                    <span className="font-bold text-amber-200">{price}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <section className="section-shell">
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {coffeeMenu.map((item) => (
                        <article key={item.name} className="overflow-hidden rounded-lg bg-white shadow-sm ring-1 ring-stone-900/10">
                            <img src={item.image} alt={item.name} className="h-56 w-full object-cover" />
                            <div className="p-6">
                                <div className="flex items-start justify-between gap-4">
                                    <h2 className="text-2xl">{item.name}</h2>
                                    <p className="rounded-full bg-amber-100 px-3 py-1 font-bold text-stone-950">{item.price}</p>
                                </div>
                                <p className="mt-3 min-h-16 leading-7 text-stone-700">{item.description}</p>
                                <div className="mt-5 flex flex-wrap gap-2">
                                    {item.tags.map((tag) => (
                                        <span key={tag} className="rounded-full bg-stone-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-stone-700">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </article>
                    ))}
                </div>

                <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-lg bg-stone-950 p-8 text-amber-50 md:flex-row md:items-center">
                    <div>
                        <h2 className="text-3xl">Want your own recipe?</h2>
                        <p className="mt-2 text-amber-50/75">Pick base, milk, flavors, size, and extras in a simple order builder.</p>
                    </div>
                    <Link to="/order" className="btn btn-light">Create custom drink</Link>
                </div>
            </section>
        </main>
    );
}

export default MenuPage;
