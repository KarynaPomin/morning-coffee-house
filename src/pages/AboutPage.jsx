import { useState } from "react";
import aboutImage from "../assets/images/about-your-hour.jpg";

function AboutPage() {
    const [sent, setSent] = useState(false);

    function handleSubmit(event) {
        event.preventDefault();
        setSent(true);
        event.currentTarget.reset();
    }

    return (
        <main>
            <section className="section-shell grid gap-10 md:grid-cols-[0.9fr_1.1fr] md:items-center">
                <img src={aboutImage} alt="Morning Coffee House interior" className="h-[520px] w-full rounded-lg object-cover shadow-xl" />

                <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.35em] text-amber-700">About Us</p>
                    <h1 className="mt-4 text-5xl font-black md:text-6xl">A small coffee house with a slower rhythm</h1>
                    <p className="mt-6 text-lg leading-8 text-stone-700">
                        Morning Coffee House is built around the first good pause of the day. We serve carefully roasted coffee, fresh bakery plates, and seasonal drinks in a warm, friendly space.
                    </p>
                    <p className="mt-4 text-lg leading-8 text-stone-700">
                        The menu changes with the weather, but the goal stays the same: a cup that feels personal and a table where people can breathe for a minute.
                    </p>

                    <div className="mt-8 grid gap-4 sm:grid-cols-3">
                        <div className="rounded-lg bg-white p-5 shadow-sm">
                            <p className="text-3xl font-black">7:00</p>
                            <p className="mt-1 text-sm text-stone-600">open daily</p>
                        </div>
                        <div className="rounded-lg bg-white p-5 shadow-sm">
                            <p className="text-3xl font-black">12</p>
                            <p className="mt-1 text-sm text-stone-600">signature drinks</p>
                        </div>
                        <div className="rounded-lg bg-white p-5 shadow-sm">
                            <p className="text-3xl font-black">100%</p>
                            <p className="mt-1 text-sm text-stone-600">freshly ground</p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="bg-stone-950 text-amber-50">
                <div className="section-shell grid gap-10 md:grid-cols-[0.8fr_1.2fr]">
                    <div>
                        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-amber-300">Write to us</p>
                        <h2 className="mt-4 text-4xl font-black">Book a table, ask a question, or send a note.</h2>
                        <p className="mt-5 leading-7 text-amber-50/70">
                            This demo form shows how customers could contact the cafe. It confirms the message on the page and can later be connected to email or a database.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="grid gap-4 rounded-lg bg-amber-50 p-6 text-stone-950">
                        <label className="grid gap-2 font-semibold">
                            Name
                            <input required name="name" className="rounded-md border border-stone-300 px-4 py-3 font-normal outline-none focus:border-amber-700" placeholder="Your name" />
                        </label>
                        <label className="grid gap-2 font-semibold">
                            Email
                            <input required name="email" type="email" className="rounded-md border border-stone-300 px-4 py-3 font-normal outline-none focus:border-amber-700" placeholder="you@example.com" />
                        </label>
                        <label className="grid gap-2 font-semibold">
                            Message
                            <textarea required name="message" rows="5" className="resize-none rounded-md border border-stone-300 px-4 py-3 font-normal outline-none focus:border-amber-700" placeholder="How can we help?" />
                        </label>
                        <button className="btn btn-dark mt-2" type="submit">Send message</button>
                        {sent && <p className="rounded-md bg-emerald-100 px-4 py-3 text-sm font-semibold text-emerald-900">Thank you. Your message is ready to be handled by the cafe team.</p>}
                    </form>
                </div>
            </section>
        </main>
    );
}

export default AboutPage;
