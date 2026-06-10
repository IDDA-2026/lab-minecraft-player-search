export default function AboutPage() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-emerald-50 via-white to-emerald-100 p-6">
            <div className="w-full max-w-2xl bg-white border border-emerald-100 rounded-2xl shadow-lg p-8">

                {/* TITLE */}
                <h1 className="text-3xl font-bold text-emerald-700 text-center mb-6">
                    About This Project
                </h1>

                {/* DESCRIPTION */}
                <p className="text-gray-700 text-center leading-relaxed">
                    This is a simple Minecraft profile search application built with
                    <span className="text-emerald-600 font-semibold"> Next.js </span>
                    and powered by a free Minecraft API.
                </p>

                <p className="text-gray-700 text-center leading-relaxed mt-4">
                    Users can enter a Minecraft username and retrieve:
                </p>

                {/* FEATURES */}
                <ul className="mt-4 space-y-2 text-gray-700 text-center">
                    <li>🧑 Player name</li>
                    <li>🆔 UUID</li>
                    <li>🎮 Minecraft skin preview</li>
                </ul>

                {/* ERROR NOTE */}
                <div className="mt-6 bg-emerald-50 border border-emerald-200 rounded-xl p-4 text-center">
                    <p className="text-sm text-gray-700">
                        If a username does not exist, the application will display a
                        simple error message instead of results.
                    </p>
                </div>

                {/* CREDITS */}
                <div className="mt-6 text-center text-sm text-gray-500">
                    Data provided by{" "}
                    <a
                        href="https://mc-api.io"
                        target="_blank"
                        className="text-emerald-600 font-semibold hover:underline"
                    >
                        mc-api.io
                    </a>
                </div>

            </div>
        </div>
    );
}