import img_temt from "../../assets/images/features-icon-coffee.jpg";

function CoffeeTypes() {
    const listOfCoffeeTypes = [
        {
            name: "Espresso",
            description: "Rich, bold, and beautifully balanced for a fast morning lift.",
        },
        {
            name: "Latte",
            description: "Smooth steamed milk over espresso for a soft, cozy cup.",
        },
        {
            name: "Flavored Latte",
            description: "Vanilla, caramel, or hazelnut with a classic espresso base.",
        },
        {
            name: "Cold Brew",
            description: "Slow brewed for a refreshing, naturally sweet iced drink.",
        },
    ];

    return (
        <section className="section-shell !py-12">
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {listOfCoffeeTypes.map((item) => (
                    <article key={item.name} className="rounded-lg bg-white p-6 text-center shadow-sm ring-1 ring-stone-900/10">
                        <img
                            src={img_temt}
                            alt=""
                            className="mx-auto mb-4 h-20 w-20 rounded-full border-4 border-amber-900 object-cover"
                        />
                        <h2 className="mb-2 text-xl font-black">{item.name}</h2>
                        <p className="text-sm leading-6 text-stone-600">{item.description}</p>
                    </article>
                ))}
            </div>
        </section>
    );
}

export default CoffeeTypes;
