import { Link } from "react-router-dom";
import bg_img from "../../assets/images/about-your-hour.jpg";

function AboutYourHour() {
    return (
        <section className="relative flex min-h-[500px] items-center text-amber-50">
            <img
                src={bg_img}
                alt="Comfortable cafe table"
                className="absolute inset-0 -z-10 h-full w-full object-cover"
            />

            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/75 via-black/40 to-transparent" />

            <div className="section-shell">
                <div className="max-w-xl">
                    <p className="text-sm font-semibold uppercase tracking-[0.35em] text-amber-300">About your hour</p>
                    <h1 className="mt-4 text-5xl font-black">A better pause before the rest of the day</h1>
                    <p className="mt-6 text-lg leading-8 text-amber-50/85">
                        Morning Coffee is your place to pause, meet, work, or simply enjoy a warm cup made with care.
                    </p>
                    <Link to="/about" className="btn btn-light mt-8">Read our story</Link>
                </div>
            </div>
        </section>
    );
}

export default AboutYourHour;
