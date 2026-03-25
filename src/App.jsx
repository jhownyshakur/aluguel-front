import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route, Link, useNavigate, Navigate } from 'react-router-dom'

// ============================================================================
// TELA 1: PÁGINA INICIAL
// ============================================================================
function Home() {
  const navigate = useNavigate();
  return (
    <div className="bg-white">
      <div className="bg-black text-white py-24 px-8 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight mb-6">
            Sua festa pronta, <span className="text-gray-400">sem complicação.</span>
          </h1>
          <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
            Aluguel de mesas, cadeiras e equipamentos para eventos com entrega rápida e qualidade garantida.
          </p>
          <button onClick={() => navigate('/catalogo')} className="bg-white text-black font-bold text-lg px-8 py-4 rounded-full hover:bg-gray-200 transition-transform transform hover:scale-105 shadow-lg">
            Ver Catálogo Completo
          </button>
        </div>
      </div>
      <div className="py-20 px-8 max-w-6xl mx-auto">
        <h2 className="text-3xl font-extrabold text-center text-gray-900 mb-16">Como Funciona o Aluguel?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          <div className="flex flex-col items-center">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-6 shadow-sm border border-gray-200"><span className="text-3xl">📱</span></div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">1. Escolha os Itens</h3>
            <p className="text-gray-500">Navegue pelo nosso catálogo e selecione as quantidades exatas que você precisa.</p>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-6 shadow-sm border border-gray-200"><span className="text-3xl">💬</span></div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">2. Feche o Pedido</h3>
            <p className="text-gray-500">Envie sua lista para o nosso WhatsApp com um clique. Confirmamos tudo na hora.</p>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-6 shadow-sm border border-gray-200"><span className="text-3xl">🚚</span></div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">3. Receba no Local</h3>
            <p className="text-gray-500">Nós entregamos e retiramos os equipamentos no endereço da sua festa.</p>
          </div>
        </div>
      </div>
      <footer className="bg-gray-50 border-t border-gray-200 py-10 text-center text-gray-500">
        <p className="font-semibold text-gray-800">AlugueFácil Equipamentos © 2026</p>
        <p className="text-sm mt-2">Barueri, SP - Atendemos toda a região.</p>
      </footer>
    </div>
  )
}

// ============================================================================
// TELA 2: VITRINE DO CLIENTE (Carrinho)
// ============================================================================
function Vitrine() {
  const [produtos, setProdutos] = useState([]);
  const [carrinho, setCarrinho] = useState([]);
  const [termoBusca, setTermoBusca] = useState(''); // <- NOVO: Guarda o que o cliente digitou

  useEffect(() => {
    fetch('http://localhost:8080/api/produtos')
      .then(res => res.json())
      .then(dados => setProdutos(dados))
      .catch(erro => console.error(erro));
  }, []);

  // NOVO: A mágica do filtro! Ele olha se o nome ou a descrição tem a palavra digitada
  const produtosFiltrados = produtos.filter(produto => 
    produto.nome.toLowerCase().includes(termoBusca.toLowerCase()) || 
    produto.descricao.toLowerCase().includes(termoBusca.toLowerCase())
  );

  const adicionarAoCarrinho = (produto) => {
    setCarrinho(carrinhoAtual => {
      const itemJaExiste = carrinhoAtual.find(item => item.id === produto.id);
      if (itemJaExiste) {
        if (itemJaExiste.quantidade >= produto.estoque) {
          alert(`Ops! Só temos ${produto.estoque} unidades de ${produto.nome} disponíveis.`);
          return carrinhoAtual;
        }
        return carrinhoAtual.map(item => item.id === produto.id ? { ...item, quantidade: item.quantidade + 1 } : item);
      }
      return [...carrinhoAtual, { ...produto, quantidade: 1 }];
    });
  };

  const removerDoCarrinho = (id) => {
    setCarrinho(carrinhoAtual => carrinhoAtual.filter(item => item.id !== id));
  };

  const valorTotal = carrinho.reduce((total, item) => total + (item.precoAluguel * item.quantidade), 0);

  const enviarPedidoWhatsApp = () => {
    const numeroZap = "5511999999999"; 
    let texto = "Olá! Gostaria de fazer um orçamento de aluguel:\n\n";
    carrinho.forEach(item => { texto += `▪️ ${item.quantidade}x ${item.nome} (R$ ${item.precoAluguel} un.)\n`; });
    texto += `\n*Valor Total Estimado: R$ ${valorTotal.toFixed(2)}*`;
    texto += `\n\nPodemos confirmar a disponibilidade?`;
    window.open(`https://wa.me/${numeroZap}?text=${encodeURIComponent(texto)}`, '_blank');
  };

  return (
    <div className="max-w-7xl mx-auto p-8 min-h-[80vh]">
      <header className="mb-10 text-center">
        <h1 className="text-4xl font-extrabold text-gray-900">Nosso Catálogo</h1>
        <p className="text-gray-500 mt-2 mb-8">Escolha os itens e adicione à sua lista.</p>
        
        {/* NOVO: A Barra de Pesquisa */}
        <div className="max-w-2xl mx-auto relative">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <span className="text-gray-400 text-xl">🔍</span>
          </div>
          <input 
            type="text" 
            placeholder="Buscar por mesas, cadeiras, tendas..." 
            value={termoBusca}
            onChange={e => setTermoBusca(e.target.value)}
            className="w-full p-4 pl-12 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-black shadow-sm text-lg transition-all"
          />
        </div>
      </header>

      <div className={`grid gap-8 items-start ${carrinho.length > 0 ? 'lg:grid-cols-3' : 'grid-cols-1'}`}>
        <div className={`grid gap-6 ${carrinho.length > 0 ? 'sm:grid-cols-2 lg:col-span-2' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'}`}>
          
          {/* MUDANÇA: Agora o map usa o produtosFiltrados em vez de produtos */}
          {produtosFiltrados.length === 0 ? (
            <div className="text-center py-10 col-span-full">
              <p className="text-gray-500 text-lg">Nenhum item encontrado com esse nome.</p>
            </div>
          ) : (
            produtosFiltrados.map(produto => (
              <div key={produto.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 flex flex-col hover:shadow-md transition-shadow">
                <div className="h-48 bg-gray-100">
                  <img src={produto.imagemUrl || 'https://via.placeholder.com/300?text=Sem+Foto'} alt={produto.nome} className="w-full h-full object-cover" />
                </div>
                <div className="p-5 flex-grow flex flex-col justify-between">
                  <div>
                    <h3 className="font-bold text-lg text-gray-900 leading-tight">{produto.nome}</h3>
                    <p className="text-sm text-gray-500 mt-1 line-clamp-2">{produto.descricao}</p>
                  </div>
                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-xl font-extrabold text-black">R$ {produto.precoAluguel}</span>
                      <span className="text-xs font-medium bg-gray-100 text-gray-600 px-2 py-1 rounded-full">{produto.estoque} un.</span>
                    </div>
                    <button onClick={() => adicionarAoCarrinho(produto)} disabled={produto.estoque === 0} className={`w-full font-semibold py-2 rounded-lg transition-colors text-sm ${produto.estoque === 0 ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-black text-white hover:bg-gray-800'}`}>
                      {produto.estoque === 0 ? 'Esgotado' : 'Adicionar à Lista'}
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Carrinho de Compras */}
        {carrinho.length > 0 && (
          <div className="lg:col-span-1 bg-white p-6 rounded-2xl shadow-lg border border-gray-200 sticky top-24">
            <h2 className="text-xl font-bold text-gray-900 mb-4 border-b pb-2">Sua Lista ({carrinho.length})</h2>
            <div className="space-y-4 mb-6 max-h-96 overflow-y-auto pr-2">
              {carrinho.map(item => (
                <div key={item.id} className="flex justify-between items-center bg-gray-50 p-3 rounded-lg border border-gray-100">
                  <div>
                    <p className="font-bold text-gray-800 text-sm">{item.nome}</p>
                    <p className="text-xs text-gray-500">{item.quantidade}x de R$ {item.precoAluguel}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-bold text-gray-900">R$ {(item.precoAluguel * item.quantidade).toFixed(2)}</span>
                    <button onClick={() => removerDoCarrinho(item.id)} className="text-red-500 hover:text-red-700 text-sm font-bold bg-red-50 w-6 h-6 rounded-full flex items-center justify-center">X</button>
                  </div>
                </div>
              ))}
            </div>
            <div className="border-t pt-4 mb-6">
              <div className="flex justify-between items-center text-xl font-extrabold text-gray-900">
                <span>Total Estimado:</span><span>R$ {valorTotal.toFixed(2)}</span>
              </div>
            </div>
            <button onClick={enviarPedidoWhatsApp} className="w-full bg-green-600 hover:bg-green-700 text-white font-bold text-lg py-4 rounded-xl transition-all shadow-md flex justify-center items-center gap-2">
              <span>Enviar Pedido WhatsApp</span>
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

// ============================================================================
// TELA 3: LOGIN (A nova barreira de segurança)
// ============================================================================
function Login() {
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState(false);
  const navigate = useNavigate();

  const fazerLogin = (e) => {
    e.preventDefault();
    // Senha simples para o MVP. Em um sistema gigante, isso é validado no backend!
    if (senha === 'admin123') {
      localStorage.setItem('auth_aluguel', 'logado'); // Guarda a permissão no navegador
      navigate('/admin');
    } else {
      setErro(true);
      setSenha('');
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[80vh]">
      <div className="bg-white p-8 rounded-2xl shadow-md border border-gray-100 w-full max-w-md text-center">
        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <span className="text-2xl">🔒</span>
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Acesso Restrito</h2>
        <p className="text-gray-500 mb-6">Digite a senha para gerenciar o catálogo.</p>
        
        <form onSubmit={fazerLogin} className="space-y-4">
          <div>
            <input 
              type="password" 
              placeholder="Sua senha secreta" 
              value={senha} 
              onChange={e => setSenha(e.target.value)} 
              className={`w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black text-center text-xl tracking-widest ${erro ? 'border-red-500 bg-red-50' : 'border-gray-300'}`}
            />
            {erro && <p className="text-red-500 text-sm mt-2 font-medium">Senha incorreta. Tente novamente.</p>}
          </div>
          <button type="submit" className="w-full bg-black text-white font-bold py-3 rounded-lg hover:bg-gray-800 transition-colors">
            Entrar no Painel
          </button>
        </form>
      </div>
    </div>
  );
}

// ============================================================================
// O COMPONENTE GUARDA-COSTA (Rota Protegida)
// ============================================================================
function RotaProtegida({ children }) {
  const isAuth = localStorage.getItem('auth_aluguel');
  // Se estiver logado, libera a tela Admin (children). Se não, chuta pro /login.
  return isAuth === 'logado' ? children : <Navigate to="/login" />;
}

// ============================================================================
// TELA 4: PAINEL DE ADMINISTRAÇÃO
// ============================================================================
function Admin() {
  const navigate = useNavigate();
  const [produtos, setProdutos] = useState([]);
  const [idEditando, setIdEditando] = useState(null);
  const [nome, setNome] = useState('');
  const [descricao, setDescricao] = useState('');
  const [precoAluguel, setPrecoAluguel] = useState('');
  const [estoque, setEstoque] = useState('');
  const [imagemUrl, setImagemUrl] = useState('');

  const carregarProdutos = () => {
    fetch('http://localhost:8080/api/produtos').then(res => res.json()).then(dados => setProdutos(dados)).catch(erro => console.error(erro));
  };
  useEffect(() => { carregarProdutos(); }, []);

  const prepararEdicao = (produto) => {
    setIdEditando(produto.id); setNome(produto.nome); setDescricao(produto.descricao);
    setPrecoAluguel(produto.precoAluguel); setEstoque(produto.estoque); setImagemUrl(produto.imagemUrl || '');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const limparFormulario = () => {
    setIdEditando(null); setNome(''); setDescricao(''); setPrecoAluguel(''); setEstoque(''); setImagemUrl('');
  };

  const salvarProduto = (e) => {
    e.preventDefault();
    const produtoSalvar = { nome, descricao, precoAluguel: parseFloat(precoAluguel), estoque: parseInt(estoque), imagemUrl };
    const url = idEditando ? `http://localhost:8080/api/produtos/${idEditando}` : 'http://localhost:8080/api/produtos';
    const metodo = idEditando ? 'PUT' : 'POST';
    fetch(url, { method: metodo, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(produtoSalvar) })
      .then(() => { carregarProdutos(); limparFormulario(); });
  };

  const deletarProduto = (id) => {
    if (window.confirm("Tem certeza que deseja excluir?")) {
      fetch(`http://localhost:8080/api/produtos/${id}`, { method: 'DELETE' }).then(() => carregarProdutos());
    }
  };

  // Botão de Logout
  const sairDoPainel = () => {
    localStorage.removeItem('auth_aluguel');
    navigate('/login');
  };

  return (
    <div className="max-w-6xl mx-auto p-8">
      {/* Cabeçalho do Admin com botão Sair */}
      <div className="flex justify-between items-center mb-8 bg-gray-900 text-white p-6 rounded-2xl shadow-md">
        <div>
          <h1 className="text-2xl font-bold">Painel de Controle</h1>
          <p className="text-gray-400 text-sm">Gerencie o seu catálogo de produtos.</p>
        </div>
        <button onClick={sairDoPainel} className="bg-red-600 hover:bg-red-700 px-5 py-2 rounded-lg font-bold transition-colors">
          Sair do Sistema
        </button>
      </div>

      <div className={`p-6 rounded-2xl shadow-sm border mb-12 max-w-2xl mx-auto transition-colors ${idEditando ? 'bg-blue-50 border-blue-200' : 'bg-white border-gray-100'}`}>
        <h2 className="text-xl font-bold mb-4 text-gray-800">{idEditando ? '✏️ Editando Item' : 'Adicionar Novo Item'}</h2>
        <form onSubmit={salvarProduto} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input type="text" placeholder="Nome do item" value={nome} onChange={e => setNome(e.target.value)} required className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black bg-white" />
            <input type="text" placeholder="URL da Foto" value={imagemUrl} onChange={e => setImagemUrl(e.target.value)} className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black bg-white" />
          </div>
          <input type="text" placeholder="Descrição curta" value={descricao} onChange={e => setDescricao(e.target.value)} required className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black bg-white" />
          <div className="grid grid-cols-2 gap-4">
            <input type="number" step="0.01" placeholder="Preço (R$)" value={precoAluguel} onChange={e => setPrecoAluguel(e.target.value)} required className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black bg-white" />
            <input type="number" placeholder="Estoque" value={estoque} onChange={e => setEstoque(e.target.value)} required className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black bg-white" />
          </div>
          <div className="flex gap-3 pt-2">
            <button type="submit" className={`flex-1 text-white font-semibold py-3 rounded-lg transition-all duration-200 ${idEditando ? 'bg-blue-600 hover:bg-blue-700' : 'bg-black hover:bg-gray-800'}`}>
              {idEditando ? 'Salvar Alterações' : 'Cadastrar Produto'}
            </button>
            {idEditando && (
              <button type="button" onClick={limparFormulario} className="flex-1 bg-gray-200 text-gray-800 font-semibold py-3 rounded-lg hover:bg-gray-300 transition-all duration-200">Cancelar</button>
            )}
          </div>
        </form>
      </div>

      <div>
        <h2 className="text-2xl font-bold mb-6 text-gray-900 border-b pb-2">Gerenciar Itens</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {produtos.map(produto => (
            <div key={produto.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 flex flex-col">
              <div className="h-48 bg-gray-100"><img src={produto.imagemUrl || 'https://via.placeholder.com/300?text=Sem+Foto'} alt={produto.nome} className="w-full h-full object-cover" /></div>
              <div className="p-5 flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-lg text-gray-900 leading-tight">{produto.nome}</h3>
                  <p className="text-sm text-gray-500 mt-1 line-clamp-2">{produto.descricao}</p>
                </div>
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-xl font-extrabold text-black">R$ {produto.precoAluguel}</span>
                    <span className="text-xs font-medium bg-gray-100 text-gray-600 px-2 py-1 rounded-full">{produto.estoque} un.</span>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => prepararEdicao(produto)} className="flex-1 bg-blue-50 text-blue-600 hover:bg-blue-100 font-semibold py-2 rounded-lg transition-colors text-sm">Editar</button>
                    <button onClick={() => deletarProduto(produto.id)} className="flex-1 bg-red-50 text-red-600 hover:bg-red-100 font-semibold py-2 rounded-lg transition-colors text-sm">Remover</button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// ============================================================================
// O ROTEADOR COM A ROTA PROTEGIDA
// ============================================================================
function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50 font-sans text-gray-800 flex flex-col">
        <nav className="bg-black text-white p-4 shadow-md sticky top-0 z-50">
          <div className="max-w-7xl mx-auto flex justify-between items-center px-4">
            <Link to="/" className="font-extrabold text-2xl tracking-widest uppercase hover:text-gray-300 transition-colors">
              Alugue<span className="text-gray-400">Fácil</span>
            </Link>
            <div className="space-x-1 md:space-x-4">
              <Link to="/" className="hover:text-gray-300 font-medium px-2 py-2 transition-colors text-sm md:text-base">Início</Link>
              <Link to="/catalogo" className="hover:text-gray-300 font-medium px-2 py-2 transition-colors text-sm md:text-base">Catálogo</Link>
              {/* O botão Admin agora pode levar pro Login ou direto pro painel, o Roteador decide! */}
              
            </div>
          </div>
        </nav>
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/catalogo" element={<Vitrine />} />
            <Route path="/login" element={<Login />} />
            
            {/* A Mágica de Segurança acontece aqui! */}
            <Route path="/admin" element={
              <RotaProtegida>
                <Admin />
              </RotaProtegida>
            } />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}

export default App