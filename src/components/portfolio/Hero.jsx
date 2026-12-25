import React, { useEffect, useState } from "react";
import INFO from "../../data/user";

const Hero = () => {
	const { hero, main } = INFO;
	const [roleIndex, setRoleIndex] = useState(0);

	useEffect(() => {
		const roles = setInterval(() => {
			setRoleIndex((i) => (i + 1) % hero.roles.length);
		}, 2600);
		return () => clearInterval(roles);
	}, [hero.roles.length]);

	const scrollTo = (href) => (e) => {
		if (!href?.startsWith("#")) return;
		e.preventDefault();
		const target = document.querySelector(href);
		if (target) target.scrollIntoView({ behavior: "smooth" });
	};

	return (
		<section id="top" className="pf-hero">
			<div className="pf-hero-inner">
				<div className="pf-hero-meta">
					<span className="dot" aria-hidden="true" />
					<span>Open to Senior &amp; Lead Mobile Engineer Roles</span>
				</div>

				<h1 className="pf-hero-title">
					{hero.greeting}{" "}
					<span className="accent">{main.name.split(" ")[0]}</span>,
					<br />
					<span key={roleIndex} className="pf-hero-role">
						{hero.roles[roleIndex]}
					</span>
				</h1>

				<p className="pf-hero-desc">{hero.description}</p>

				<div className="pf-hero-ctas">
					<a
						href={hero.ctaPrimary.href}
						className="pf-btn pf-btn-primary"
						onClick={scrollTo(hero.ctaPrimary.href)}
					>
						{hero.ctaPrimary.label}
					</a>
					<a
						href={hero.ctaSecondary.href}
						className="pf-btn pf-btn-ghost"
						onClick={scrollTo(hero.ctaSecondary.href)}
					>
						{hero.ctaSecondary.label}
					</a>
				</div>

				<div className="pf-hero-scroll">
					<span className="pf-hero-scroll-line" aria-hidden="true" />
					<span>Scroll</span>
				</div>
			</div>
		</section>
	);
};

export default Hero;
