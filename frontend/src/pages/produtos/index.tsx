import { api } from "@/api/axiosInstance";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";

export default function Produtos() {
  const [produtos, setProdutos] = useState([]);
  const router = useRouter();

  useEffect(() => {
    buscarProdutos();
  }, []);

  const buscarProdutos = async () => {
    try {
      const response = await api.get("/produtos");
      setProdutos(response.data);
    } catch (error) {
      console.error("Erro ao buscar produtos:", error);
    }
  };

  const deletarProduto = async (id: number) => {
    if (confirm("Tem certeza que quer deletar?")) {
      try {
        await api.delete(`/produtos/${id}`);
        buscarProdutos();
      } catch (error) {
        console.error("Erro ao deletar:", error);
      }
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Produtos</h1>
      <Link href="/produtos/novo">
        <button style={{ marginBottom: "20px", padding: "10px 20px" }}>
          + Novo Produto
        </button>
      </Link>

      <table border={1} cellPadding="10">
        <thead>
          <tr>
            <th>Nome</th>
            <th>Preço</th>
            <th>Quantidade</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {produtos.map((produto: any) => (
            <tr key={produto.id}>
              <td>{produto.nome}</td>
              <td>R$ {produto.preco}</td>
              <td>{produto.quantidade}</td>
              <td>
                <Link href={`/produtos/${produto.id}`}>
                  <button style={{ marginRight: "10px" }}>Editar</button>
                </Link>
                <button onClick={() => deletarProduto(produto.id)}>
                  Deletar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}