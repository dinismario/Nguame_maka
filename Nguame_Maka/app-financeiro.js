// Gestão Financeira e Relatórios

NguameMakaSystem.prototype.loadFinanceiro = function() {
    const financeiro = JSON.parse(localStorage.getItem('financeiro') || '[]');
    const receitas = financeiro.filter(f => f.tipo === 'receita').reduce((sum, f) => sum + f.valor, 0);
    const despesas = financeiro.filter(f => f.tipo === 'despesa').reduce((sum, f) => sum + f.valor, 0);
    const lucro = receitas - despesas;
    
    const mainContent = document.getElementById('mainContent');

    mainContent.innerHTML = `
        <div class="mb-6 flex items-center justify-between">
            <div>
                <h1 class="text-3xl font-bold text-gray-800">Gestão Financeira</h1>
                <p class="text-gray-600 mt-2">Controle receitas, despesas e lucros</p>
            </div>
            <button onclick="app.showAddTransacaoModal()" 
                class="bg-gradient-to-r from-yellow-400 to-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition transform hover:scale-105">
                <i class="fas fa-plus mr-2"></i>Registrar Transação
            </button>
        </div>

        <!-- Cards Resumo -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div class="stat-card bg-gradient-to-br from-green-500 to-green-600 text-white">
                <div class="flex items-center justify-between">
                    <div>
                        <p class="text-green-100 text-sm">Total Receitas</p>
                        <h3 class="text-3xl font-bold mt-2">${this.formatCurrency(receitas)}</h3>
                    </div>
                    <div class="bg-white bg-opacity-30 p-4 rounded-full">
                        <i class="fas fa-arrow-up text-3xl"></i>
                    </div>
                </div>
            </div>

            <div class="stat-card bg-gradient-to-br from-red-500 to-red-600 text-white">
                <div class="flex items-center justify-between">
                    <div>
                        <p class="text-red-100 text-sm">Total Despesas</p>
                        <h3 class="text-3xl font-bold mt-2">${this.formatCurrency(despesas)}</h3>
                    </div>
                    <div class="bg-white bg-opacity-30 p-4 rounded-full">
                        <i class="fas fa-arrow-down text-3xl"></i>
                    </div>
                </div>
            </div>

            <div class="stat-card bg-gradient-to-br from-yellow-400 to-yellow-500 text-white">
                <div class="flex items-center justify-between">
                    <div>
                        <p class="text-yellow-100 text-sm">Lucro Líquido</p>
                        <h3 class="text-3xl font-bold mt-2">${this.formatCurrency(lucro)}</h3>
                    </div>
                    <div class="bg-white bg-opacity-30 p-4 rounded-full">
                        <i class="fas fa-chart-line text-3xl"></i>
                    </div>
                </div>
            </div>
        </div>

        <!-- Filtros -->
        <div class="bg-white p-4 rounded-xl shadow-lg mb-6">
            <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Período</label>
                    <select id="periodoFilter" onchange="app.filtrarFinanceiro()"
                        class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400">
                        <option value="todos">Todos</option>
                        <option value="mes">Este Mês</option>
                        <option value="ano">Este Ano</option>
                    </select>
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Tipo</label>
                    <select id="tipoFilter" onchange="app.filtrarFinanceiro()"
                        class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400">
                        <option value="todos">Todos</option>
                        <option value="receita">Receitas</option>
                        <option value="despesa">Despesas</option>
                    </select>
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Data Início</label>
                    <input type="date" id="dataInicio" onchange="app.filtrarFinanceiro()"
                        class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400">
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Data Fim</label>
                    <input type="date" id="dataFim" onchange="app.filtrarFinanceiro()"
                        class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400">
                </div>
            </div>
        </div>

        <!-- Tabela de Transações -->
        <div class="bg-white rounded-xl shadow-lg overflow-hidden">
            <div class="table-responsive">
                <table class="w-full">
                    <thead>
                        <tr>
                            <th>Data</th>
                            <th>Tipo</th>
                            <th>Categoria</th>
                            <th>Descrição</th>
                            <th>Valor</th>
                            <th class="text-center">Ações</th>
                        </tr>
                    </thead>
                    <tbody id="financeiroTableBody">
                        ${financeiro.sort((a, b) => new Date(b.data) - new Date(a.data)).map(f => `
                            <tr data-tipo="${f.tipo}" data-data="${f.data}">
                                <td>${this.formatDate(f.data)}</td>
                                <td>
                                    <span class="status-badge ${f.tipo === 'receita' ? 'status-concluido' : 'bg-red-100 text-red-800'}">
                                        ${f.tipo === 'receita' ? 'Receita' : 'Despesa'}
                                    </span>
                                </td>
                                <td>${f.categoria}</td>
                                <td>${f.descricao}</td>
                                <td class="font-semibold ${f.tipo === 'receita' ? 'text-green-600' : 'text-red-600'}">
                                    ${f.tipo === 'receita' ? '+' : '-'} ${this.formatCurrency(f.valor)}
                                </td>
                                <td class="text-center">
                                    <button onclick="app.deleteTransacao(${f.id})" 
                                        class="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded transition">
                                        <i class="fas fa-trash"></i>
                                    </button>
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `;
};

NguameMakaSystem.prototype.showAddTransacaoModal = function() {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal-content w-full max-w-2xl p-8">
            <div class="flex items-center justify-between mb-6">
                <h2 class="text-2xl font-bold text-gray-800">Registrar Transação</h2>
                <button onclick="this.closest('.modal-overlay').remove()" 
                    class="text-gray-400 hover:text-gray-600 text-2xl">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <form id="addTransacaoForm" class="space-y-4">
                <div class="grid grid-cols-2 gap-4">
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">Tipo</label>
                        <select name="tipo" id="tipoTransacao" required
                            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400">
                            <option value="">Selecione...</option>
                            <option value="receita">Receita</option>
                            <option value="despesa">Despesa</option>
                        </select>
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">Data</label>
                        <input type="date" name="data" required value="${new Date().toISOString().split('T')[0]}"
                            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400">
                    </div>
                    <div class="col-span-2">
                        <label class="block text-sm font-medium text-gray-700 mb-2">Categoria</label>
                        <select name="categoria" id="categoriaTransacao" required
                            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400">
                            <option value="">Selecione o tipo primeiro...</option>
                        </select>
                    </div>
                    <div class="col-span-2">
                        <label class="block text-sm font-medium text-gray-700 mb-2">Descrição</label>
                        <input type="text" name="descricao" required
                            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400"
                            placeholder="Descrição da transação">
                    </div>
                    <div class="col-span-2">
                        <label class="block text-sm font-medium text-gray-700 mb-2">Valor (AOA)</label>
                        <input type="number" name="valor" required min="1" step="0.01"
                            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400"
                            placeholder="0.00">
                    </div>
                </div>
                <div class="flex space-x-4 mt-6">
                    <button type="submit" 
                        class="flex-1 bg-gradient-to-r from-yellow-400 to-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition">
                        <i class="fas fa-save mr-2"></i>Salvar
                    </button>
                    <button type="button" onclick="this.closest('.modal-overlay').remove()" 
                        class="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-800 px-6 py-3 rounded-lg font-semibold transition">
                        Cancelar
                    </button>
                </div>
            </form>
        </div>
    `;
    
    document.body.appendChild(modal);

    // Atualizar categorias baseado no tipo
    document.getElementById('tipoTransacao').addEventListener('change', (e) => {
        const categoriaSelect = document.getElementById('categoriaTransacao');
        const tipo = e.target.value;
        
        let categorias = [];
        if (tipo === 'receita') {
            categorias = ['Serviço de Transporte', 'Fretamento', 'Outros'];
        } else if (tipo === 'despesa') {
            categorias = ['Combustível', 'Manutenção', 'Salários', 'Impostos', 'Seguro', 'Outros'];
        }
        
        categoriaSelect.innerHTML = '<option value="">Selecione...</option>' + 
            categorias.map(c => `<option value="${c}">${c}</option>`).join('');
    });
    
    document.getElementById('addTransacaoForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const financeiro = JSON.parse(localStorage.getItem('financeiro') || '[]');
        
        const novaTransacao = {
            id: Date.now(),
            tipo: formData.get('tipo'),
            categoria: formData.get('categoria'),
            descricao: formData.get('descricao'),
            valor: parseFloat(formData.get('valor')),
            data: formData.get('data')
        };
        
        financeiro.push(novaTransacao);
        localStorage.setItem('financeiro', JSON.stringify(financeiro));
        
        modal.remove();
        this.showToast('Transação registrada com sucesso!', 'success');
        this.loadFinanceiro();
    });
};

NguameMakaSystem.prototype.deleteTransacao = function(id) {
    if (confirm('Tem certeza que deseja excluir esta transação?')) {
        const financeiro = JSON.parse(localStorage.getItem('financeiro') || '[]');
        const filtered = financeiro.filter(f => f.id !== id);
        localStorage.setItem('financeiro', JSON.stringify(filtered));
        this.showToast('Transação excluída com sucesso!', 'success');
        this.loadFinanceiro();
    }
};

NguameMakaSystem.prototype.filtrarFinanceiro = function() {
    const periodo = document.getElementById('periodoFilter').value;
    const tipo = document.getElementById('tipoFilter').value;
    const dataInicio = document.getElementById('dataInicio').value;
    const dataFim = document.getElementById('dataFim').value;
    
    const rows = document.querySelectorAll('#financeiroTableBody tr');
    const hoje = new Date();
    
    rows.forEach(row => {
        let mostrar = true;
        const rowTipo = row.dataset.tipo;
        const rowData = new Date(row.dataset.data);
        
        // Filtro de tipo
        if (tipo !== 'todos' && rowTipo !== tipo) {
            mostrar = false;
        }
        
        // Filtro de período
        if (periodo === 'mes') {
            const inicioMes = new Date(hoje.getFullYear(), hoje.getMonth(), 1);
            if (rowData < inicioMes) mostrar = false;
        } else if (periodo === 'ano') {
            const inicioAno = new Date(hoje.getFullYear(), 0, 1);
            if (rowData < inicioAno) mostrar = false;
        }
        
        // Filtro de data
        if (dataInicio && rowData < new Date(dataInicio)) {
            mostrar = false;
        }
        if (dataFim && rowData > new Date(dataFim)) {
            mostrar = false;
        }
        
        row.style.display = mostrar ? '' : 'none';
    });
};

// Relatórios
NguameMakaSystem.prototype.loadRelatorios = function() {
    const veiculos = JSON.parse(localStorage.getItem('veiculos') || '[]');
    const motoristas = JSON.parse(localStorage.getItem('motoristas') || '[]');
    const servicos = JSON.parse(localStorage.getItem('servicos') || '[]');
    const financeiro = JSON.parse(localStorage.getItem('financeiro') || '[]');
    
    const mainContent = document.getElementById('mainContent');

    mainContent.innerHTML = `
        <div class="mb-6">
            <h1 class="text-3xl font-bold text-gray-800">Relatórios Operacionais</h1>
            <p class="text-gray-600 mt-2">Gere e exporte relatórios do sistema</p>
        </div>

        <!-- Cards de Relatórios -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div class="bg-white rounded-xl shadow-lg p-6 card-hover">
                <div class="flex items-center mb-4">
                    <div class="bg-yellow-100 p-3 rounded-full">
                        <i class="fas fa-car text-yellow-600 text-2xl"></i>
                    </div>
                    <h3 class="text-lg font-semibold text-gray-800 ml-4">Relatório de Frota</h3>
                </div>
                <p class="text-gray-600 mb-4">Estado completo da frota de veículos</p>
                <button onclick="app.gerarRelatorioFrota()" 
                    class="w-full bg-gradient-to-r from-yellow-400 to-red-600 text-white px-4 py-2 rounded-lg font-semibold hover:shadow-lg transition">
                    <i class="fas fa-download mr-2"></i>Gerar Relatório
                </button>
            </div>

            <div class="bg-white rounded-xl shadow-lg p-6 card-hover">
                <div class="flex items-center mb-4">
                    <div class="bg-blue-100 p-3 rounded-full">
                        <i class="fas fa-users text-blue-600 text-2xl"></i>
                    </div>
                    <h3 class="text-lg font-semibold text-gray-800 ml-4">Relatório de Motoristas</h3>
                </div>
                <p class="text-gray-600 mb-4">Lista completa de motoristas e status</p>
                <button onclick="app.gerarRelatorioMotoristas()" 
                    class="w-full bg-gradient-to-r from-yellow-400 to-red-600 text-white px-4 py-2 rounded-lg font-semibold hover:shadow-lg transition">
                    <i class="fas fa-download mr-2"></i>Gerar Relatório
                </button>
            </div>

            <div class="bg-white rounded-xl shadow-lg p-6 card-hover">
                <div class="flex items-center mb-4">
                    <div class="bg-green-100 p-3 rounded-full">
                        <i class="fas fa-clipboard-list text-green-600 text-2xl"></i>
                    </div>
                    <h3 class="text-lg font-semibold text-gray-800 ml-4">Relatório de Serviços</h3>
                </div>
                <p class="text-gray-600 mb-4">Histórico completo de serviços</p>
                <button onclick="app.gerarRelatorioServicos()" 
                    class="w-full bg-gradient-to-r from-yellow-400 to-red-600 text-white px-4 py-2 rounded-lg font-semibold hover:shadow-lg transition">
                    <i class="fas fa-download mr-2"></i>Gerar Relatório
                </button>
            </div>

            <div class="bg-white rounded-xl shadow-lg p-6 card-hover">
                <div class="flex items-center mb-4">
                    <div class="bg-red-100 p-3 rounded-full">
                        <i class="fas fa-chart-line text-red-600 text-2xl"></i>
                    </div>
                    <h3 class="text-lg font-semibold text-gray-800 ml-4">Relatório Financeiro</h3>
                </div>
                <p class="text-gray-600 mb-4">Análise de receitas e despesas</p>
                <button onclick="app.gerarRelatorioFinanceiro()" 
                    class="w-full bg-gradient-to-r from-yellow-400 to-red-600 text-white px-4 py-2 rounded-lg font-semibold hover:shadow-lg transition">
                    <i class="fas fa-download mr-2"></i>Gerar Relatório
                </button>
            </div>

            <div class="bg-white rounded-xl shadow-lg p-6 card-hover">
                <div class="flex items-center mb-4">
                    <div class="bg-purple-100 p-3 rounded-full">
                        <i class="fas fa-route text-purple-600 text-2xl"></i>
                    </div>
                    <h3 class="text-lg font-semibold text-gray-800 ml-4">Relatório de Rotas</h3>
                </div>
                <p class="text-gray-600 mb-4">Estatísticas por rota</p>
                <button onclick="app.gerarRelatorioRotas()" 
                    class="w-full bg-gradient-to-r from-yellow-400 to-red-600 text-white px-4 py-2 rounded-lg font-semibold hover:shadow-lg transition">
                    <i class="fas fa-download mr-2"></i>Gerar Relatório
                </button>
            </div>

            <div class="bg-white rounded-xl shadow-lg p-6 card-hover">
                <div class="flex items-center mb-4">
                    <div class="bg-gray-700 p-3 rounded-full">
                        <i class="fas fa-file-pdf text-white text-2xl"></i>
                    </div>
                    <h3 class="text-lg font-semibold text-gray-800 ml-4">Relatório Completo</h3>
                </div>
                <p class="text-gray-600 mb-4">Relatório completo do sistema</p>
                <button onclick="app.gerarRelatorioCompleto()" 
                    class="w-full bg-gradient-to-r from-yellow-400 to-red-600 text-white px-4 py-2 rounded-lg font-semibold hover:shadow-lg transition">
                    <i class="fas fa-download mr-2"></i>Gerar Relatório
                </button>
            </div>
        </div>

        <!-- Estatísticas Rápidas -->
        <div class="mt-8 bg-white rounded-xl shadow-lg p-6">
            <h3 class="text-lg font-semibold text-gray-800 mb-4">Resumo Executivo</h3>
            <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div class="text-center p-4 bg-gray-50 rounded-lg">
                    <p class="text-sm text-gray-600">Total Veículos</p>
                    <p class="text-2xl font-bold text-gray-800">${veiculos.length}</p>
                </div>
                <div class="text-center p-4 bg-gray-50 rounded-lg">
                    <p class="text-sm text-gray-600">Total Motoristas</p>
                    <p class="text-2xl font-bold text-gray-800">${motoristas.length}</p>
                </div>
                <div class="text-center p-4 bg-gray-50 rounded-lg">
                    <p class="text-sm text-gray-600">Total Serviços</p>
                    <p class="text-2xl font-bold text-gray-800">${servicos.length}</p>
                </div>
                <div class="text-center p-4 bg-gray-50 rounded-lg">
                    <p class="text-sm text-gray-600">Transações</p>
                    <p class="text-2xl font-bold text-gray-800">${financeiro.length}</p>
                </div>
            </div>
        </div>
    `;
};

NguameMakaSystem.prototype.gerarRelatorioFrota = function() {
    const veiculos = JSON.parse(localStorage.getItem('veiculos') || '[]');
    
    let html = `
        <html>
        <head>
            <title>Relatório de Frota - Nguame Maka</title>
            <style>
                body { font-family: Arial, sans-serif; padding: 20px; }
                h1 { color: #FCD34D; border-bottom: 3px solid #DC2626; padding-bottom: 10px; }
                table { width: 100%; border-collapse: collapse; margin-top: 20px; }
                th, td { border: 1px solid #ddd; padding: 12px; text-align: left; }
                th { background-color: #FCD34D; color: #000; }
                tr:nth-child(even) { background-color: #f9f9f9; }
                .footer { margin-top: 40px; text-align: center; color: #666; }
            </style>
        </head>
        <body>
            <h1>Relatório de Frota - Nguame Maka</h1>
            <p><strong>Data de Geração:</strong> ${this.formatDate(new Date().toISOString().split('T')[0])}</p>
            <p><strong>Total de Veículos:</strong> ${veiculos.length}</p>
            
            <table>
                <thead>
                    <tr>
                        <th>Matrícula</th>
                        <th>Modelo</th>
                        <th>Tipo</th>
                        <th>Capacidade</th>
                        <th>Ano</th>
                        <th>Quilometragem</th>
                        <th>Estado</th>
                    </tr>
                </thead>
                <tbody>
                    ${veiculos.map(v => `
                        <tr>
                            <td>${v.matricula}</td>
                            <td>${v.modelo}</td>
                            <td>${v.tipo}</td>
                            <td>${v.capacidade}</td>
                            <td>${v.ano}</td>
                            <td>${v.quilometragem} km</td>
                            <td>${this.getEstadoLabel(v.estado)}</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
            
            <div class="footer">
                <p>Sistema de Gestão de Transporte - Nguame Maka</p>
            </div>
        </body>
        </html>
    `;
    
    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'relatorio-frota.html';
    a.click();
    
    this.showToast('Relatório gerado com sucesso!', 'success');
};

NguameMakaSystem.prototype.gerarRelatorioServicos = function() {
    const servicos = JSON.parse(localStorage.getItem('servicos') || '[]');
    
    let html = `
        <html>
        <head>
            <title>Relatório de Serviços - Nguame Maka</title>
            <style>
                body { font-family: Arial, sans-serif; padding: 20px; }
                h1 { color: #FCD34D; border-bottom: 3px solid #DC2626; padding-bottom: 10px; }
                table { width: 100%; border-collapse: collapse; margin-top: 20px; }
                th, td { border: 1px solid #ddd; padding: 12px; text-align: left; }
                th { background-color: #FCD34D; color: #000; }
                tr:nth-child(even) { background-color: #f9f9f9; }
                .footer { margin-top: 40px; text-align: center; color: #666; }
            </style>
        </head>
        <body>
            <h1>Relatório de Serviços - Nguame Maka</h1>
            <p><strong>Data de Geração:</strong> ${this.formatDate(new Date().toISOString().split('T')[0])}</p>
            <p><strong>Total de Serviços:</strong> ${servicos.length}</p>
            
            <table>
                <thead>
                    <tr>
                        <th>Cliente</th>
                        <th>Rota</th>
                        <th>Data</th>
                        <th>Passageiros</th>
                        <th>Valor</th>
                        <th>Estado</th>
                    </tr>
                </thead>
                <tbody>
                    ${servicos.map(s => `
                        <tr>
                            <td>${s.clienteNome}</td>
                            <td>${s.rotaNome}</td>
                            <td>${this.formatDate(s.dataViagem)}</td>
                            <td>${s.passageiros}</td>
                            <td>${this.formatCurrency(s.valor)}</td>
                            <td>${s.estado}</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
            
            <div class="footer">
                <p>Sistema de Gestão de Transporte - Nguame Maka</p>
            </div>
        </body>
        </html>
    `;
    
    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'relatorio-servicos.html';
    a.click();
    
    this.showToast('Relatório gerado com sucesso!', 'success');
};

NguameMakaSystem.prototype.gerarRelatorioFinanceiro = function() {
    const financeiro = JSON.parse(localStorage.getItem('financeiro') || '[]');
    const receitas = financeiro.filter(f => f.tipo === 'receita').reduce((sum, f) => sum + f.valor, 0);
    const despesas = financeiro.filter(f => f.tipo === 'despesa').reduce((sum, f) => sum + f.valor, 0);
    const lucro = receitas - despesas;
    
    let html = `
        <html>
        <head>
            <title>Relatório Financeiro - Nguame Maka</title>
            <style>
                body { font-family: Arial, sans-serif; padding: 20px; }
                h1 { color: #FCD34D; border-bottom: 3px solid #DC2626; padding-bottom: 10px; }
                .summary { background: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0; }
                .summary-item { display: flex; justify-content: space-between; margin: 10px 0; font-size: 18px; }
                .summary-item.total { border-top: 2px solid #333; padding-top: 10px; font-weight: bold; }
                table { width: 100%; border-collapse: collapse; margin-top: 20px; }
                th, td { border: 1px solid #ddd; padding: 12px; text-align: left; }
                th { background-color: #FCD34D; color: #000; }
                tr:nth-child(even) { background-color: #f9f9f9; }
                .receita { color: green; }
                .despesa { color: red; }
                .footer { margin-top: 40px; text-align: center; color: #666; }
            </style>
        </head>
        <body>
            <h1>Relatório Financeiro - Nguame Maka</h1>
            <p><strong>Data de Geração:</strong> ${this.formatDate(new Date().toISOString().split('T')[0])}</p>
            
            <div class="summary">
                <div class="summary-item">
                    <span>Total Receitas:</span>
                    <span class="receita">${this.formatCurrency(receitas)}</span>
                </div>
                <div class="summary-item">
                    <span>Total Despesas:</span>
                    <span class="despesa">${this.formatCurrency(despesas)}</span>
                </div>
                <div class="summary-item total">
                    <span>Lucro Líquido:</span>
                    <span>${this.formatCurrency(lucro)}</span>
                </div>
            </div>
            
            <table>
                <thead>
                    <tr>
                        <th>Data</th>
                        <th>Tipo</th>
                        <th>Categoria</th>
                        <th>Descrição</th>
                        <th>Valor</th>
                    </tr>
                </thead>
                <tbody>
                    ${financeiro.map(f => `
                        <tr>
                            <td>${this.formatDate(f.data)}</td>
                            <td>${f.tipo === 'receita' ? 'Receita' : 'Despesa'}</td>
                            <td>${f.categoria}</td>
                            <td>${f.descricao}</td>
                            <td class="${f.tipo}">${f.tipo === 'receita' ? '+' : '-'} ${this.formatCurrency(f.valor)}</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
            
            <div class="footer">
                <p>Sistema de Gestão de Transporte - Nguame Maka</p>
            </div>
        </body>
        </html>
    `;
    
    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'relatorio-financeiro.html';
    a.click();
    
    this.showToast('Relatório gerado com sucesso!', 'success');
};

NguameMakaSystem.prototype.gerarRelatorioMotoristas = function() {
    this.showToast('Funcionalidade disponível na versão completa', 'info');
};

NguameMakaSystem.prototype.gerarRelatorioRotas = function() {
    this.showToast('Funcionalidade disponível na versão completa', 'info');
};

NguameMakaSystem.prototype.gerarRelatorioCompleto = function() {
    this.showToast('Gerando relatório completo...', 'info');
    setTimeout(() => {
        this.gerarRelatorioFrota();
        this.gerarRelatorioServicos();
        this.gerarRelatorioFinanceiro();
    }, 500);
};

// Pagamentos do Cliente
NguameMakaSystem.prototype.loadMeusPagamentos = function() {
    const servicos = JSON.parse(localStorage.getItem('servicos') || '[]');
    const meusServicos = servicos.filter(s => s.clienteId === this.currentUser.id);
    const totalPago = meusServicos.filter(s => s.pagamento === 'pago').reduce((sum, s) => sum + s.valor, 0);
    const totalPendente = meusServicos.filter(s => s.pagamento === 'pendente').reduce((sum, s) => sum + s.valor, 0);
    
    const mainContent = document.getElementById('mainContent');

    mainContent.innerHTML = `
        <div class="mb-6">
            <h1 class="text-3xl font-bold text-gray-800">Meus Pagamentos</h1>
            <p class="text-gray-600 mt-2">Histórico de pagamentos realizados</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div class="stat-card bg-gradient-to-br from-green-500 to-green-600 text-white">
                <div class="flex items-center justify-between">
                    <div>
                        <p class="text-green-100 text-sm">Total Pago</p>
                        <h3 class="text-3xl font-bold mt-2">${this.formatCurrency(totalPago)}</h3>
                    </div>
                    <div class="bg-white bg-opacity-30 p-4 rounded-full">
                        <i class="fas fa-check-circle text-3xl"></i>
                    </div>
                </div>
            </div>

            <div class="stat-card bg-gradient-to-br from-yellow-400 to-yellow-500 text-white">
                <div class="flex items-center justify-between">
                    <div>
                        <p class="text-yellow-100 text-sm">Total Pendente</p>
                        <h3 class="text-3xl font-bold mt-2">${this.formatCurrency(totalPendente)}</h3>
                    </div>
                    <div class="bg-white bg-opacity-30 p-4 rounded-full">
                        <i class="fas fa-clock text-3xl"></i>
                    </div>
                </div>
            </div>
        </div>

        <div class="bg-white rounded-xl shadow-lg overflow-hidden">
            <div class="table-responsive">
                <table class="w-full">
                    <thead>
                        <tr>
                            <th>Data Serviço</th>
                            <th>Rota</th>
                            <th>Valor</th>
                            <th>Estado Pagamento</th>
                            <th>Data Pagamento</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${meusServicos.map(s => `
                            <tr>
                                <td>${this.formatDate(s.dataViagem)}</td>
                                <td>${s.rotaNome}</td>
                                <td class="font-semibold">${this.formatCurrency(s.valor)}</td>
                                <td><span class="status-badge ${s.pagamento === 'pago' ? 'status-concluido' : 'status-pendente'}">${s.pagamento}</span></td>
                                <td>${s.dataPagamento ? this.formatDate(s.dataPagamento) : '-'}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `;
};