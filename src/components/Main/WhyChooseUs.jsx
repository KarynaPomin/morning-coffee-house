import { Link } from "react-router-dom";
import img_coffee from "../../assets/images/choose-us-img-coffee.jpg";

function WhyChooseUs() {
    return (
        <section className="grid w-full grid-cols-1 md:grid-cols-3">
            <div className="flex min-h-[420px] flex-col justify-center bg-stone-950 p-8 text-amber-50 md:p-10">
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-300">Why us</p>
                <h1 className="mt-4 text-4xl font-black">Coffee that feels personal</h1>
                <p className="mt-5 leading-7 text-amber-50/75">
                    We grind fresh, balance every recipe, and keep the space relaxed enough for work, friends, or five quiet minutes alone.
                </p>
                <Link to="/about" className="btn btn-light mt-8 self-start">Learn more</Link>
            </div>

            <img
                src={img_coffee}
                alt="Fresh coffee preparation"
                className="h-[420px] w-full object-cover"
            />

            <div className="flex min-h-[420px] flex-col justify-center bg-amber-100 p-8 text-stone-950 md:p-10">
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-800">Morning happy</p>
                <h1 className="mt-4 text-4xl font-black">20% off from 7:00 to 10:00</h1>
                <p className="mt-5 leading-7 text-stone-700">
                    Start early with house espresso, latte, or cold brew and add a fresh pastry while the city is still waking up.
                </p>
                <Link to="/menu" className="btn btn-dark mt-8 self-start">See the menu</Link>
            </div>
        </section>
    );
}

export default WhyChooseUs;
