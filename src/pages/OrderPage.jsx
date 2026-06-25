import { useMemo, useState } from "react";
import coffeeImage from "../assets/images/choose-us-img-coffee.jpg";

const options = {
    base: [
        { label: "Espresso", price: 3.2 },
        { label: "Cold brew", price: 4.2 },
        { label: "Matcha", price: 4.5 },
    ],
    milk: [
        { label: "Whole milk", price: 0 },
        { label: "Oat milk", price: 0.6 },
        { label: "Almond milk", price: 0.6 },
    ],
    flavor: [
        { label: "No syrup", price: 0 },
        { label: "Vanilla", price: 0.5 },
        { label: "Caramel", price: 0.5 },
        { label: "Hazelnut", price: 0.5 },
    ],
    size: [
        { label: "Small", price: 0 },
        { label: "Regular", price: 0.8 },
        { label: "Large", price: 1.4 },
    ],
};

function OrderPage() {
    const [drink, setDrink] = useState({
        base: options.base[0],
        milk: options.milk[0],
        flavor: options.flavor[0],
        size: options.size[1],
        extraShot: false,
        whippedCream: false,
        note: "",
    });
    const [submitted, setSubmitted] = useState(false);

    const total = useMemo(() => {
        const extras = (drink.extraShot ? 1 : 0) + (drink.whippedCream ? 0.7 : 0);
        return drink.base.price + drink.milk.price + drink.flavor.price + drink.size.price + extras;
    }, [drink]);

    const drinkName = [drink.size.label, drink.flavor.label !== "No syrup" ? drink.flavor.label : "", drink.base.label]
        .filter(Boolean)
        .join(" ");

    function selectOption(group, label) {
        const selected = options[group].find((item) => item.label === label);
        setDrink((current) => ({ ...current, [group]: selected }));
        setSubmitted(false);
    }

    function handleSubmit(event) {
        event.preventDefault();
        setSubmitted(true);
    }

    return (
        <main>
            <section className="section-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
                <div className="lg:sticky lg:top-28">
                    <img src={coffeeImage} alt="Custom coffee order" className="h-[460px] w-full rounded-lg object-cover shadow-xl" />
                    <div className="mt-6 rounded-lg bg-stone-950 p-6 text-amber-50">
                        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-300">Your drink</p>
                        <h1 className="mt-3 text-4xl font-black">{drinkName}</h1>
                        <div className="mt-5 grid gap-2 text-amber-50/80">
                            <p>Milk: {drink.milk.label}</p>
                            <p>Extras: {[drink.extraShot && "extra shot", drink.whippedCream && "whipped cream"].filter(Boolean).join(", ") || "none"}</p>
                            {drink.note && <p>Note: {drink.note}</p>}
                        </div>
                        <p className="mt-6 text-4xl font-black text-amber-200">${total.toFixed(2)}</p>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="rounded-lg bg-white p-6 shadow-sm ring-1 ring-stone-900/10 md:p-8">
                    <p className="text-sm font-semibold uppercase tracking-[0.35em] text-amber-700">Order</p>
                    <h2 className="mt-4 text-4xl font-black">Build your own menu favorite</h2>
                    <p className="mt-3 leading-7 text-stone-600">Choose the ingredients and see your drink summary before sending the demo order.</p>

                    {Object.entries(options).map(([group, values]) => (
                        <fieldset key={group} className="mt-8">
                            <legend className="mb-3 text-lg font-bold capitalize">{group}</legend>
                            <div className="grid gap-3 sm:grid-cols-2">
                                {values.map((item) => (
                                    <label key={item.label} className={`cursor-pointer rounded-lg border p-4 transition ${drink[group].label === item.label ? "border-stone-950 bg-amber-100" : "border-stone-200 hover:border-amber-700"}`}>
                                        <input
                                            type="radio"
                                            name={group}
                                            value={item.label}
                                            checked={drink[group].label === item.label}
                                            onChange={() => selectOption(group, item.label)}
                                            className="sr-only"
                                        />
                                        <span className="block font-semibold">{item.label}</span>
                                        <span className="text-sm text-stone-600">{item.price ? `+$${item.price.toFixed(2)}` : "included"}</span>
                                    </label>
                                ))}
                            </div>
                        </fieldset>
                    ))}

                    <fieldset className="mt-8">
                        <legend className="mb-3 text-lg font-bold">Extras</legend>
                        <div className="grid gap-3 sm:grid-cols-2">
                            <label className="flex cursor-pointer items-center justify-between rounded-lg border border-stone-200 p-4">
                                <span>
                                    <span className="block font-semibold">Extra espresso shot</span>
                                    <span className="text-sm text-stone-600">+$1.00</span>
                                </span>
                                <input type="checkbox" checked={drink.extraShot} onChange={(event) => setDrink((current) => ({ ...current, extraShot: event.target.checked }))} className="h-5 w-5 accent-stone-950" />
                            </label>
                            <label className="flex cursor-pointer items-center justify-between rounded-lg border border-stone-200 p-4">
                                <span>
                                    <span className="block font-semibold">Whipped cream</span>
                                    <span className="text-sm text-stone-600">+$0.70</span>
                                </span>
                                <input type="checkbox" checked={drink.whippedCream} onChange={(event) => setDrink((current) => ({ ...current, whippedCream: event.target.checked }))} className="h-5 w-5 accent-stone-950" />
                            </label>
                        </div>
                    </fieldset>

                    <label className="mt-8 grid gap-2 font-semibold">
                        Barista note
                        <textarea
                            rows="4"
                            value={drink.note}
                            onChange={(event) => {
                                setDrink((current) => ({ ...current, note: event.target.value }));
                                setSubmitted(false);
                            }}
                            className="resize-none rounded-md border border-stone-300 px-4 py-3 font-normal outline-none focus:border-amber-700"
                            placeholder="Less ice, extra hot, no cinnamon..."
                        />
                    </label>

                    <button className="btn btn-dark mt-8 w-full" type="submit">Send demo order</button>
                    {submitted && <p className="mt-4 rounded-md bg-emerald-100 px-4 py-3 text-sm font-semibold text-emerald-900">Order preview sent. In a real cafe this would go to the counter or checkout.</p>}
                </form>
            </section>
        </main>
    );
}

export default OrderPage;
