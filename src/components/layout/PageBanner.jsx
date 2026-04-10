import { Link } from "react-router-dom";

export default function PageBanner({ title, subtitle, path }) {
  return (
    <section className="bg-[#594A66] text-white py-20 px-6">
      <div className="max-w-6xl mx-auto text-center">
        <h1 className="text-4xl md:text-5xl font-[200]">{title}</h1>
        {subtitle && (
          <p className="mt-4 text-white/70 max-w-2xl mx-auto text-base">
            {subtitle}
          </p>
        )}
        {path && (
          <div className="mt-6 flex items-center justify-center gap-2 text-sm text-white/60">
            {path.map((item, i) => (
              <span key={i} className="flex items-center gap-2">
                {i > 0 && <span>/</span>}
                {item.href ? (
                  <Link to={item.href} className="hover:text-white transition">
                    {item.label}
                  </Link>
                ) : (
                  <span className="text-white">{item.label}</span>
                )}
              </span>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
