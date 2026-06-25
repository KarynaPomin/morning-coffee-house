import { Link } from "react-router-dom";
import bg_baner from "../../assets/images/baner.jpg";

function Baner() {
    return (
        <section className="relative flex min-h-[72vh] items-center overflow-hidden text-amber-50">
            <img
                src={bg_baner}
                alt="Coffee bar with fresh drinks"
                className="absolute inset-0 -z-10 h-full w-full object-cover"
            />

            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/75 via-black/45 to-black/10" />

            <div className="mx-auto flex w-full max-w-7xl flex-col px-5 py-20 md:px-12">
                <p className="mb-4 text-sm font-semibold uppercase tracking-[0.35em] text-amber-200">
                    Fresh beans. Calm mornings. Real flavor.
                </p>
                <h1 className="max-w-3xl text-5xl font-black leading-tight md:text-7xl">
                    Savor the Perfect Brew
                </h1>
                <p className="mt-6 max-w-2xl text-lg leading-8 text-amber-50/90 md:text-xl">
                    At Morning Coffee, every cup feels thoughtful: locally roasted beans, seasonal syrups, fresh pastry, and a warm place to slow down before the day gets loud.
                </p>

                <div className="mt-10 flex flex-wrap gap-4">
                    <Link to="/order" className="btn btn-light">Build your order</Link>
                    <Link to="/menu" className="btn btn-dark border border-amber-100/40">View menu</Link>
                </div>
            </div>
        </section>
    );
}

export default Baner;
