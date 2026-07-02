import { useTest } from "../../hooks/useTest";

export default function Home() {
  // changeTheme ele entra ao lado de changeTest
  const { test, changeTest } = useTest();
  const msg = test ? "Sim" : "Não";
  return (
    <main className="p-10 max-w-4xl mx-auto space-y-4">
      <h3 className="text-3xl font-extrabold">Bem-vindos à aula de React!</h3>
      <p className="text-lg opacity-80">
        Este texto altera sua cor automaticamente porque o componente pai (App)
        está reagindo à mudança de estado do Contexto.
      </p>
      <p>Contexto: {msg}</p>
      <button
        onClick={changeTest}
        className="bg-purple-900 text-white px-5 py-2 rounded-md "
      >
        Mudar Contexto
      </button>
      {/* <button
        onClick={changeTheme}
        className="bg-purple-900 text-white px-5 py-2 rounded-md "
      >
        Mudar tema
      </button> */}
    </main>
  );
}
