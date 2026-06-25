import { useState } from "react";
import { Link } from "react-router-dom";
import button_prev from "/button-prev.png";
import button_next from "/button-next.png";
import coffee_in_this_season from "/coffe-in-this-season.png";

function MorningHappy() {
    const images = [
        { id: 1, pathImg: "visitUs-coffee-1.jpg", name: "Autumn Spice Latte", ingredients: "espresso, milk, pumpkin spice, cinnamon" },
        { id: 2, pathImg: "visitUs-coffee-2.jpg", name: "Caramel Maple Brew", ingredients: "espresso, milk, maple syrup, caramel" },
        { id: 3, pathImg: "visitUs-coffee-2.jpg", name: "Winter Vanilla Mocha", ingredients: "espresso, milk, chocolate, vanilla" },
        { id: 4, pathImg: "visitUs-coffee-3.jpg", name: "Hazelnut Snow Coffee", ingredients: "espresso, milk, hazelnut syrup" },
        { id: 5, pathImg: "visitUs-coffee-1.jpg", name: "Spring Honey Latte", ingredients: "espresso, milk, honey" },
        { id: 6, pathImg: "visitUs-coffee-1.jpg", name: "Iced Blossom Coffee", ingredients: "cold brew, floral syrup, milk" },
        { id: 7, pathImg: "visitUs-coffee-1.jpg", name: "Summer Coconut Brew", ingredients: "espresso, coconut milk, ice" },
        { id: 8, pathImg: "visitUs-coffee-3.jpg", name: "Orange Cinnamon Espresso", ingredients: "espresso, orange zest, cinnamon" },
    ];

    const [startIndexOfImg, setStartIndexOfImg] = useState(0);
    const imagesPerPage = 4;

    const handleNext = () => {
        if (startIndexOfImg + imagesPerPage < images.length) {
            setStartIndexOfImg(startIndexOfImg + imagesPerPage);
        }
    };

    const handlePrev = () => {
        if (startIndexOfImg - imagesPerPage >= 0) {
            setStartIndexOfImg(startIndexOfImg - imagesPerPage);
        }
    };

    const visibleImages = images.slice(startIndexOfImg, startIndexOfImg + imagesPerPage);

    return (
        <section className="section-shell grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div>
                <img src={coffee_in_this_season} alt="Coffee in this season" className="mb-5 w-48" />
                <h1 className="text-4xl font-black md:text-5xl">Seasonal drinks worth visiting for</h1>
                <p className="mt-5 leading-8 text-stone-700">
                    Our bar changes flavors through the year, from warm spice and maple to bright citrus and iced coconut.
                </p>

                <div className="mt-8 flex flex-wrap gap-4">
                    <Link to="/menu" className="btn btn-dark">Explore drinks</Link>
                    <Link to="/order" className="btn bg-white text-stone-950 ring-1 ring-stone-900/10 hover:bg-amber-100">Make your own</Link>
                </div>
            </div>

            <div>
                <div className="mb-5 flex items-end justify-between gap-4">
                    <div>
                        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-800">Visit us today</p>
                        <h2 className="mt-2 text-3xl font-black">Customer favorites</h2>
                    </div>
                    <div className="flex gap-2">
                        <button onClick={handlePrev} disabled={startIndexOfImg === 0} className="rounded-full bg-white p-2 shadow-sm disabled:opacity-40" aria-label="Previous drinks">
                            <img src={button_prev} alt="" className="h-7 w-7" />
                        </button>
                        <button onClick={handleNext} disabled={startIndexOfImg + imagesPerPage >= images.length} className="rounded-full bg-white p-2 shadow-sm disabled:opacity-40" aria-label="Next drinks">
                            <img src={button_next} alt="" className="h-7 w-7" />
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {visibleImages.map((image) => (
                        <article key={image.id} className="overflow-hidden rounded-lg bg-white shadow-sm ring-1 ring-stone-900/10">
                            <img src={`/${image.pathImg}`} alt={image.name} className="h-44 w-full object-cover" />
                            <div className="p-4">
                                <h3 className="font-bold">{image.name}</h3>
                                <p className="mt-1 text-sm leading-6 text-stone-600">{image.ingredients}</p>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default MorningHappy;
