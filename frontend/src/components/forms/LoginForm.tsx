import { useState } from "react";
import { saveTokens } from "../../lib/storage";
import { login } from "../../services/auth";

export default function LoginForm() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    async function handleSubmit(event: React.FormEvent) {

        event.preventDefault();

        setError("");

        setLoading(true);

        try {

            const response = await login({

                username,

                password,

            });

            saveTokens(
                response.data.access,
                response.data.refresh
            );

            window.location.href = "/dashboard";

        } catch (err: any) {

            if (err.response?.data?.detail) {

                setError(err.response.data.detail);

            } else {

                setError("Error al conectar con el servidor.");

            }

        } finally {

            setLoading(false);

        }

    }

    return (
        <div className="min-h-screen bg-gray-900 flex items-center justify-center">

            <div className="w-full max-w-md rounded-2xl bg-gray-800 p-10 shadow-2xl">

                <h1 className="text-center text-4xl font-bold text-white">
                    GRIDTOR
                </h1>

                <p className="mt-3 text-center text-gray-400">
                    Monitoreo de Grupos Electrógenos
                </p>

                <form
                    onSubmit={handleSubmit}
                    className="mt-10 space-y-5"
                >

                    <input
                        type="text"
                        placeholder="Usuario"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        className="w-full rounded-lg border border-gray-600 bg-gray-700 px-4 py-3 text-white outline-none focus:border-blue-500"
                    />

                    <input
                        type="password"
                        placeholder="Contraseña"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full rounded-lg border border-gray-600 bg-gray-700 px-4 py-3 text-white outline-none focus:border-blue-500"
                    />

                    {
                        error && (

                            <div className="rounded-lg bg-red-600 p-3 text-center text-white">

                                {error}

                            </div>

                        )
                    }

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                    >

                        {loading ? "Iniciando..." : "Iniciar sesión"}

                    </button>

                </form>

            </div>

        </div>
    );
}