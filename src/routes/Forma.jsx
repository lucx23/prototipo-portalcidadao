import React from 'react'

const Forma = () => {
    return (
        <div className="flex flex-col p-10 gap-10 justify-center items-center">
            <h1 className="font-bold text-2xl md:text-4xl text-center">
                Como você deseja solicitar:
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xl md:text-3xl text-center w-full max-w-5xl">
                {/* Entrar na conta */}
                <div className="flex flex-col gap-4 w-full">
                    <a
                        href="/entrar"
                        className="border border-gray-600 px-7 py-5 bg-gray-400 rounded-2xl block"
                    >
                        Entrar na <br /> <strong>minha conta</strong>
                    </a>
                    <p className="text-sm text-gray-600">
                        Use sua conta pessoal para registrar e acompanhar suas solicitações.
                    </p>
                </div>

                {/* Entrar como anônimo */}
                <div className="flex flex-col gap-4 w-full">
                    <a
                        href="/"
                        className="border border-gray-600 px-7 py-5 rounded-2xl block"
                    >
                        Entrar como <br /> <strong>Anônimo</strong>
                    </a>
                    <p className="text-sm text-gray-600">
                        Prefere não se identificar? Sem problemas! Sua solicitação será
                        confidencial.
                    </p>
                </div>

                {/* Criar minha conta — ocupa as 2 colunas */}
                <a
                    href="/criar-conta"
                    className="border border-gray-600 py-6 rounded-2xl font-semibold text-center transition-all md:col-span-2 hover:bg-gray-200"
                >
                    Criar minha conta
                </a>
            </div>
        </div>
    )
}

export default Forma
