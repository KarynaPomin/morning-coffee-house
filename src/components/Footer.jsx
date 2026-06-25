import icon_instagram from "../assets/icons/instagram-circle_19029562.svg";
import icon_facebook from "../assets/icons/facebook_6422199.svg";
import icon_tiktok from "../assets/icons/tiktok-circle_19029580.svg";

function Footer() {
    return (
        <footer className="bg-stone-950 px-6 py-12 text-amber-50">
            <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-8 md:flex-row">
                <div className="max-w-md text-center md:text-left">
                    <p className="text-lg font-semibold">Morning Coffee House</p>
                    <p className="mt-3 text-sm leading-6 text-amber-50/70">
                        Fresh coffee, handmade sweets, and a comfortable table waiting for your next slow morning.
                    </p>
                </div>

                <div className="flex flex-col items-center">
                    <h2 className="mb-4 text-sm uppercase tracking-[0.25em] text-amber-200">Follow Us</h2>

                    <ol className="flex gap-6">
                        <li className="transition-transform hover:scale-110">
                            <img
                                src={icon_instagram}
                                alt="instagram"
                                className="h-9 w-9 brightness-0 invert"
                            />
                        </li>
                        <li className="transition-transform hover:scale-110">
                            <img
                                src={icon_facebook}
                                alt="facebook"
                                className="h-9 w-9 brightness-0 invert"
                            />
                        </li>
                        <li className="transition-transform hover:scale-110">
                            <img
                                src={icon_tiktok}
                                alt="tiktok"
                                className="h-9 w-9 brightness-0 invert"
                            />
                        </li>
                    </ol>
                </div>
            </div>

            <div className="mt-10 text-center text-xs text-amber-50/50">
                Copyright 2026 Morning Coffee House. All rights reserved.
            </div>
        </footer>
    );
}

export default Footer;
