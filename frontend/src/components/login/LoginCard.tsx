import LoginForm from "../forms/LoginForm";
import GridtorLogoSvg from "./svg/GridtorLogoSvg";

export default function LoginCard() {
    return (
        <div className="flex items-center justify-center">

            <div className="w-full max-w-lg rounded-3xl border border-slate-700 bg-slate-900/80 p-8 shadow-2xl backdrop-blur-md">

                <div className="mb-10 text-center">

                    <h1 className="text-5xl font-extrabold tracking-wide text-white">
                        <GridtorLogoSvg width={90} />
                    </h1>

                    <p className="mt-4 text-xl text-blue-400">
                        Sistema de Monitoreo
                    </p>

                    <p className="text-xl text-blue-400">
                        de Grupos Electrógenos
                    </p>

                </div>

                <LoginForm />

                <div className="mt-8 border-t border-slate-700 pt-6 text-center text-sm text-slate-400">

                    Versión 1.0.0

                </div>

            </div>

        </div>
    );
}