import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-10 space-y-14">
      {/* HERO */}
      <section className="text-center space-y-5">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">USONOI</h1>
        <p className="text-base md:text-lg text-gray-600 max-w-3xl mx-auto">
          Soluciones con drones y servicios digitales: de la captura y el análisis de datos
          a la producción audiovisual, 3D y desarrollo web.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
          <Link
            href="/contacto"
            className="inline-flex items-center justify-center rounded-lg bg-electric px-6 py-3 font-semibold text-white hover:opacity-90"
          >
            Reservar vuelo
          </Link>
          <Link
            href="/academia"
            className="inline-flex items-center justify-center rounded-lg bg-black px-6 py-3 font-semibold text-white hover:bg-gray-800"
          >
            Entrar a la Academia
          </Link>
        </div>
      </section>

      {/* SERVICIOS PRINCIPALES */}
      <section className="space-y-6">
        <h2 className="text-2xl md:text-3xl font-bold">Nuestros Servicios</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <Link href="/uso-web" className="group rounded-2xl border p-6 bg-gray-50 hover:bg-gray-100 transition">
            <div className="text-3xl">🧑‍💻</div>
            <h3 className="mt-2 text-xl font-semibold">USO_WEB</h3>
            <p className="mt-1 text-gray-600">Figma/Webflow y Next.js + APIs + VPS.</p>
            <span className="mt-4 inline-block text-electric font-semibold group-hover:underline">Ver detalles →</span>
          </Link>

          <Link href="/uso-tec" className="group rounded-2xl border p-6 bg-gray-50 hover:bg-gray-100 transition">
            <div className="text-3xl">🕹️</div>
            <h3 className="mt-2 text-xl font-semibold">USO_TEC</h3>
            <p className="mt-1 text-gray-600">Fotogrametría, inspecciones y agricultura con DJI.</p>
            <span className="mt-4 inline-block text-electric font-semibold group-hover:underline">Ver detalles →</span>
          </Link>

          <Link href="/uso-rec" className="group rounded-2xl border p-6 bg-gray-50 hover:bg-gray-100 transition">
            <div className="text-3xl">🎥</div>
            <h3 className="mt-2 text-xl font-semibold">USO_REC</h3>
            <p className="mt-1 text-gray-600">Drones compactos, FPV y cine. Edición básica/avanzada.</p>
            <span className="mt-4 inline-block text-electric font-semibold group-hover:underline">Ver detalles →</span>
          </Link>

          <Link href="/uso-3d" className="group rounded-2xl border p-6 bg-gray-50 hover:bg-gray-100 transition">
            <div className="text-3xl">🏘️</div>
            <h3 className="mt-2 text-xl font-semibold">USO_3D</h3>
            <p className="mt-1 text-gray-600">Modelado y renders (Blender/Unreal/V-Ray) y VR.</p>
            <span className="mt-4 inline-block text-electric font-semibold group-hover:underline">Ver detalles →</span>
          </Link>
        </div>
      </section>

      {/* SECCIONES EXTRA */}
      <section className="space-y-6">
        <h2 className="text-2xl md:text-3xl font-bold">Más sobre Usonoi</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          <Link href="/sobre-nosotros" className="rounded-xl border p-4 text-center hover:bg-gray-50">👥 <span className="block font-semibold mt-1">Equipo</span></Link>
          <Link href="/academia" className="rounded-xl border p-4 text-center hover:bg-gray-50">🎓 <span className="block font-semibold mt-1">Academia</span></Link>
          <Link href="/store" className="rounded-xl border p-4 text-center hover:bg-gray-50">🛒 <span className="block font-semibold mt-1">Tienda</span></Link>
          <Link href="/galeria" className="rounded-xl border p-4 text-center hover:bg-gray-50">📸 <span className="block font-semibold mt-1">Galería</span></Link>
          <Link href="/contacto" className="rounded-xl border p-4 text-center hover:bg-gray-50">📞 <span className="block font-semibold mt-1">Contacto</span></Link>
          <Link href="/login" className="rounded-xl border p-4 text-center hover:bg-gray-50">🔑 <span className="block font-semibold mt-1">Login</span></Link>
        </div>
      </section>
    </main>
  );
}