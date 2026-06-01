import Carrossel from "@/components/Carrossel";
import products from "../../produtos.json";
import CardProduto from "@/components/CardProduto";


export default function Home() {
  const produtosEmDestaque = products.filter(
    (produto) => produto.destaque === true
  )
  return (
    <div className="w-full">
      <Carrossel />
      <div className="text-center my-10">
        <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight">
          Produtos em Destaque
        </h1>
        <p className="text-slate-500 mt-2">
          Os materiais mais procurados e organizados para sua rotina
        </p>
      </div>
      {/* Grid Responsivo para os Cards:
          1 coluna no celular | 2 colunas no tablet | 3 colunas em telas grandes
      */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto px-4">

         {produtosEmDestaque.map((produto) => (
          <CardProduto
            key={produto.id} // Elemento obrigatório do React para controle de reconciliação
            id={produto.id}
            title={produto.title}
            description={produto.description}
            price={produto.price}
            imageSrc={produto.imageSrc}
            destaque={produto.destaque}
          />
        ))}

      </div>
    </div>
  )
}