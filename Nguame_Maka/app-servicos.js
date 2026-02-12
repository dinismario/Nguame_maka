// Gestão de Serviços e Funcionalidades de Cliente/Funcionário

// Solicitar Serviço (Cliente)
NguameMakaSystem.prototype.loadSolicitarServico = function() {
    const rotas = JSON.parse(localStorage.getItem('rotas') || '[]');
    const mainContent = document.getElementById('mainContent');

    mainContent.innerHTML = `
        <div class="mb-6">
            <h1 class="text-3xl font-bold text-gray-800">Solicitar Serviço de Transporte</h1>
            <p class="text-gray-600 mt-2">Preencha os dados para solicitar um serviço</p>
        </div>

        <div class="bg-white rounded-xl shadow-lg p-8 max-w-3xl mx-auto">
            <form id="solicitarServicoForm" class="space-y-6">
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Selecione a Rota</label>
                    <select name="rotaId" id="rotaSelect" required
                        class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400">
                        <option value="">Escolha uma rota...</option>
                        ${rotas.map(r => `
                            <option value="${r.id}" data-preco="${r.preco}">
                                ${r.nome} - ${this.formatCurrency(r.preco)} por passageiro
                            </option>
                        `).join('')}
                    </select>
                </div>

                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Data da Viagem</label>
                    <input type="date" name="dataViagem" required min="${new Date().toISOString().split('T')[0]}"
                        class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400">
                </div>

                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Número de Passageiros</label>
                    <input type="number" name="passageiros" id="passageirosInput" required min="1" max="30" value="1"
                        class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400">
                </div>

                <div class="bg-gray-50 p-6 rounded-lg border-2 border-yellow-400">
                    <div class="flex items-center justify-between mb-2">
                        <span class="text-gray-700 font-medium">Preço por Passageiro:</span>
                        <span class="text-xl font-bold text-gray-800" id="precoUnitario">Kz 0</span>
                    </div>
                    <div class="flex items-center justify-between">
                        <span class="text-gray-700 font-medium">Total a Pagar:</span>
                        <span class="text-2xl font-bold text-red-600" id="valorTotal">Kz 0</span>
                    </div>
                </div>

                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Observações (Opcional)</label>
                    <textarea name="observacoes" rows="3"
                        class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400"
                        placeholder="Alguma informação adicional..."></textarea>
                </div>

                <button type="submit" 
                    class="w-full bg-gradient-to-r from-yellow-400 to-red-600 text-white px-6 py-4 rounded-lg font-semibold text-lg hover:shadow-lg transition transform hover:scale-105">
                    <i class="fas fa-paper-plane mr-2"></i>Enviar Solicitação
                </button>
            </form>
        </div>
    `;

    // Calcular valor total automaticamente
    const rotaSelect = document.getElementById('rotaSelect');
    const passageirosInput = document.getElementById('passageirosInput');
    
    const calcularTotal = () => {
        const selectedOption = rotaSelect.options[rotaSelect.selectedIndex];
        const preco = parseInt(selectedOption.dataset.preco || 0);
        const passageiros = parseInt(passageirosInput.value || 0);
        const total = preco * passageiros;
        
        document.getElementById('precoUnitario').textContent = this.formatCurrency(preco);
        document.getElementById('valorTotal').textContent = this.formatCurrency(total);
    };

    rotaSelect.addEventListener('change', calcularTotal);
    passageirosInput.addEventListener('input', calcularTotal);

    // Submit do formulário
    document.getElementById('solicitarServicoForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const servicos = JSON.parse(localStorage.getItem('servicos') || '[]');
        const rotaId = parseInt(formData.get('rotaId'));
        const rota = rotas.find(r => r.id === rotaId);
        const passageiros = parseInt(formData.get('passageiros'));

        const novoServico = {
            id: Date.now(),
            clienteId: this.currentUser.id,
            clienteNome: this.currentUser.nome,
            rotaId: rotaId,
            rotaNome: rota.nome,
            dataViagem: formData.get('dataViagem'),
            passageiros: passageiros,
            valor: rota.preco * passageiros,
            estado: 'pendente',
            pagamento: 'pendente',
            dataSolicitacao: new Date().toISOString().split('T')[0],
            observacoes: formData.get('observacoes'),
            veiculoId: null,
            motoristaId: null
        };

        servicos.push(novoServico);
        localStorage.setItem('servicos', JSON.stringify(servicos));

        this.showToast('Solicitação enviada com sucesso! Aguarde a confirmação.', 'success');
        this.loadContent('meus-servicos');
    });
};

// Meus Serviços (Cliente)
NguameMakaSystem.prototype.loadMeusServicos = function() {
    const servicos = JSON.parse(localStorage.getItem('servicos') || '[]');
    const meusServicos = servicos.filter(s => s.clienteId === this.currentUser.id);
    const mainContent = document.getElementById('mainContent');

    mainContent.innerHTML = `
        <div class="mb-6">
            <h1 class="text-3xl font-bold text-gray-800">Meus Serviços</h1>
            <p class="text-gray-600 mt-2">Acompanhe o estado dos seus serviços solicitados</p>
        </div>

        <div class="space-y-4">
            ${meusServicos.length === 0 ? `
                <div class="bg-white p-12 rounded-xl shadow-lg text-center">
                    <i class="fas fa-inbox text-6xl text-gray-300 mb-4"></i>
                    <h3 class="text-xl font-semibold text-gray-600 mb-2">Nenhum serviço encontrado</h3>
                    <p class="text-gray-500 mb-6">Você ainda não solicitou nenhum serviço</p>
                    <button onclick="app.loadContent('solicitar')" 
                        class="bg-gradient-to-r from-yellow-400 to-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition">
                        <i class="fas fa-plus mr-2"></i>Solicitar Serviço
                    </button>
                </div>
            ` : meusServicos.map(s => `
                <div class="bg-white rounded-xl shadow-lg overflow-hidden">
                    <div class="bg-gradient-to-r from-yellow-400 to-red-600 p-4 text-white">
                        <div class="flex items-center justify-between">
                            <div>
                                <h3 class="text-xl font-bold">${s.rotaNome}</h3>
                                <p class="text-sm opacity-90">Solicitado em ${this.formatDate(s.dataSolicitacao)}</p>
                            </div>
                            <span class="status-badge ${s.estado === 'concluido' ? 'bg-green-100 text-green-800' : 
                                s.estado === 'confirmado' ? 'bg-blue-100 text-blue-800' : 
                                s.estado === 'cancelado' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'}">
                                ${s.estado.toUpperCase()}
                            </span>
                        </div>
                    </div>
                    <div class="p-6">
                        <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                            <div>
                                <p class="text-sm text-gray-600">Data da Viagem</p>
                                <p class="font-semibold text-gray-800">${this.formatDate(s.dataViagem)}</p>
                            </div>
                            <div>
                                <p class="text-sm text-gray-600">Passageiros</p>
                                <p class="font-semibold text-gray-800">${s.passageiros}</p>
                            </div>
                            <div>
                                <p class="text-sm text-gray-600">Valor Total</p>
                                <p class="font-semibold text-gray-800">${this.formatCurrency(s.valor)}</p>
                            </div>
                            <div>
                                <p class="text-sm text-gray-600">Pagamento</p>
                                <span class="status-badge ${s.pagamento === 'pago' ? 'status-concluido' : 'status-pendente'}">
                                    ${s.pagamento}
                                </span>
                            </div>
                        </div>
                        ${s.veiculoId ? `
                            <div class="bg-gray-50 p-4 rounded-lg">
                                <p class="text-sm text-gray-600 mb-2">Informações da Viagem</p>
                                <p class="text-gray-800">Veículo e motorista atribuídos</p>
                            </div>
                        ` : ''}
                        ${s.estado === 'pendente' && s.pagamento === 'pendente' ? `
                            <div class="mt-4 flex space-x-2">
                                <button onclick="app.pagarServico(${s.id})"
                                    class="flex-1 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg transition">
                                    <i class="fas fa-money-bill mr-2"></i>Efetuar Pagamento
                                </button>
                                <button onclick="app.cancelarServico(${s.id})"
                                    class="flex-1 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition">
                                    <i class="fas fa-times mr-2"></i>Cancelar
                                </button>
                            </div>
                        ` : ''}
                    </div>
                </div>
            `).join('')}
        </div>
    `;
};

// Pagar Serviço (Cliente)
NguameMakaSystem.prototype.pagarServico = function(servicoId) {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    
    const servicos = JSON.parse(localStorage.getItem('servicos') || '[]');
    const servico = servicos.find(s => s.id === servicoId);

    modal.innerHTML = `
        <div class="modal-content w-full max-w-md p-8">
            <div class="text-center mb-6">
                <div class="bg-yellow-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <i class="fas fa-money-bill-wave text-yellow-600 text-2xl"></i>
                </div>
                <h2 class="text-2xl font-bold text-gray-800">Efetuar Pagamento</h2>
                <p class="text-gray-600 mt-2">Confirme o pagamento do serviço</p>
            </div>
            
            <div class="bg-gray-50 p-4 rounded-lg mb-6">
                <div class="flex items-center justify-between mb-2">
                    <span class="text-gray-700">Serviço:</span>
                    <span class="font-semibold">${servico.rotaNome}</span>
                </div>
                <div class="flex items-center justify-between mb-2">
                    <span class="text-gray-700">Passageiros:</span>
                    <span class="font-semibold">${servico.passageiros}</span>
                </div>
                <div class="flex items-center justify-between pt-2 border-t border-gray-200">
                    <span class="text-gray-700 font-semibold">Total:</span>
                    <span class="text-2xl font-bold text-red-600">${this.formatCurrency(servico.valor)}</span>
                </div>
            </div>

            <form id="pagamentoForm" class="space-y-4">
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Método de Pagamento</label>
                    <select name="metodo" required
                        class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400">
                        <option value="">Selecione...</option>
                        <option value="transferencia">Transferência Bancária</option>
                        <option value="multicaixa">Multicaixa Express</option>
                        <option value="dinheiro">Dinheiro</option>
                    </select>
                </div>

                <div class="flex space-x-4">
                    <button type="submit" 
                        class="flex-1 bg-gradient-to-r from-yellow-400 to-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition">
                        <i class="fas fa-check mr-2"></i>Confirmar Pagamento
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
    
    document.getElementById('pagamentoForm').addEventListener('submit', (e) => {
        e.preventDefault();
        
        const servicos = JSON.parse(localStorage.getItem('servicos') || '[]');
        const index = servicos.findIndex(s => s.id === servicoId);
        
        if (index !== -1) {
            servicos[index].pagamento = 'pago';
            servicos[index].dataPagamento = new Date().toISOString().split('T')[0];
            localStorage.setItem('servicos', JSON.stringify(servicos));
            
            // Registrar no financeiro
            const financeiro = JSON.parse(localStorage.getItem('financeiro') || '[]');
            financeiro.push({
                id: Date.now(),
                tipo: 'receita',
                categoria: 'Serviço de Transporte',
                descricao: `Pagamento - ${servico.rotaNome}`,
                valor: servico.valor,
                data: new Date().toISOString().split('T')[0],
                servicoId: servicoId
            });
            localStorage.setItem('financeiro', JSON.stringify(financeiro));
            
            modal.remove();
            this.showToast('Pagamento registrado com sucesso!', 'success');
            this.loadContent('meus-servicos');
        }
    });
};

// Cancelar Serviço (Cliente)
NguameMakaSystem.prototype.cancelarServico = function(servicoId) {
    if (confirm('Tem certeza que deseja cancelar este serviço?')) {
        const servicos = JSON.parse(localStorage.getItem('servicos') || '[]');
        const index = servicos.findIndex(s => s.id === servicoId);
        
        if (index !== -1) {
            servicos[index].estado = 'cancelado';
            localStorage.setItem('servicos', JSON.stringify(servicos));
            
            this.showToast('Serviço cancelado', 'info');
            this.loadContent('meus-servicos');
        }
    }
};

// Gestão de Serviços (Gestor/Funcionário)
NguameMakaSystem.prototype.loadServicos = function() {
    const servicos = JSON.parse(localStorage.getItem('servicos') || '[]');
    const veiculos = JSON.parse(localStorage.getItem('veiculos') || '[]');
    const motoristas = JSON.parse(localStorage.getItem('motoristas') || '[]');
    const mainContent = document.getElementById('mainContent');

    mainContent.innerHTML = `
        <div class="mb-6">
            <h1 class="text-3xl font-bold text-gray-800">Gestão de Serviços</h1>
            <p class="text-gray-600 mt-2">Gerencie todos os serviços solicitados</p>
        </div>

        <!-- Filtros -->
        <div class="bg-white p-4 rounded-xl shadow-lg mb-6">
            <div class="flex flex-wrap gap-4">
                <button onclick="app.filtrarServicos('todos')" 
                    class="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 transition">
                    Todos (${servicos.length})
                </button>
                <button onclick="app.filtrarServicos('pendente')" 
                    class="px-4 py-2 rounded-lg bg-yellow-100 text-yellow-800 hover:bg-yellow-200 transition">
                    Pendentes (${servicos.filter(s => s.estado === 'pendente').length})
                </button>
                <button onclick="app.filtrarServicos('confirmado')" 
                    class="px-4 py-2 rounded-lg bg-blue-100 text-blue-800 hover:bg-blue-200 transition">
                    Confirmados (${servicos.filter(s => s.estado === 'confirmado').length})
                </button>
                <button onclick="app.filtrarServicos('concluido')" 
                    class="px-4 py-2 rounded-lg bg-green-100 text-green-800 hover:bg-green-200 transition">
                    Concluídos (${servicos.filter(s => s.estado === 'concluido').length})
                </button>
            </div>
        </div>

        <div class="bg-white rounded-xl shadow-lg overflow-hidden">
            <div class="table-responsive">
                <table class="w-full">
                    <thead>
                        <tr>
                            <th>Cliente</th>
                            <th>Rota</th>
                            <th>Data Viagem</th>
                            <th>Passageiros</th>
                            <th>Valor</th>
                            <th>Pagamento</th>
                            <th>Estado</th>
                            <th class="text-center">Ações</th>
                        </tr>
                    </thead>
                    <tbody id="servicosTableBody">
                        ${servicos.map(s => `
                            <tr data-estado="${s.estado}">
                                <td class="font-semibold">${s.clienteNome}</td>
                                <td>${s.rotaNome}</td>
                                <td>${this.formatDate(s.dataViagem)}</td>
                                <td>${s.passageiros}</td>
                                <td class="font-semibold">${this.formatCurrency(s.valor)}</td>
                                <td><span class="status-badge ${s.pagamento === 'pago' ? 'status-concluido' : 'status-pendente'}">${s.pagamento}</span></td>
                                <td><span class="status-badge status-${s.estado}">${s.estado}</span></td>
                                <td class="text-center">
                                    ${s.estado === 'pendente' && this.currentUser.tipo === 'gestor' ? `
                                        <button onclick="app.atribuirVeiculoMotorista(${s.id})" 
                                            class="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded transition mr-1">
                                            <i class="fas fa-car"></i> Atribuir
                                        </button>
                                    ` : ''}
                                    <button onclick="app.verDetalhesServico(${s.id})" 
                                        class="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded transition">
                                        <i class="fas fa-eye"></i>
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

NguameMakaSystem.prototype.filtrarServicos = function(filtro) {
    const rows = document.querySelectorAll('#servicosTableBody tr');
    rows.forEach(row => {
        if (filtro === 'todos') {
            row.style.display = '';
        } else {
            row.style.display = row.dataset.estado === filtro ? '' : 'none';
        }
    });
};

// Atribuir Veículo e Motorista
NguameMakaSystem.prototype.atribuirVeiculoMotorista = function(servicoId) {
    const veiculos = JSON.parse(localStorage.getItem('veiculos') || '[]');
    const motoristas = JSON.parse(localStorage.getItem('motoristas') || '[]');
    const servicos = JSON.parse(localStorage.getItem('servicos') || '[]');
    const servico = servicos.find(s => s.id === servicoId);

    const veiculosDisponiveis = veiculos.filter(v => v.estado === 'disponivel');
    const motoristasDisponiveis = motoristas.filter(m => m.disponivel);

    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal-content w-full max-w-2xl p-8">
            <div class="flex items-center justify-between mb-6">
                <h2 class="text-2xl font-bold text-gray-800">Atribuir Veículo e Motorista</h2>
                <button onclick="this.closest('.modal-overlay').remove()" 
                    class="text-gray-400 hover:text-gray-600 text-2xl">
                    <i class="fas fa-times"></i>
                </button>
            </div>

            <div class="bg-gray-50 p-4 rounded-lg mb-6">
                <h3 class="font-semibold text-gray-800 mb-2">Detalhes do Serviço</h3>
                <p><strong>Cliente:</strong> ${servico.clienteNome}</p>
                <p><strong>Rota:</strong> ${servico.rotaNome}</p>
                <p><strong>Data:</strong> ${this.formatDate(servico.dataViagem)}</p>
                <p><strong>Passageiros:</strong> ${servico.passageiros}</p>
            </div>

            <form id="atribuirForm" class="space-y-4">
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Selecionar Veículo</label>
                    <select name="veiculoId" required
                        class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400">
                        <option value="">Escolha um veículo...</option>
                        ${veiculosDisponiveis.map(v => `
                            <option value="${v.id}">${v.modelo} (${v.matricula}) - ${v.capacidade} lugares</option>
                        `).join('')}
                    </select>
                </div>

                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Selecionar Motorista</label>
                    <select name="motoristaId" required
                        class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400">
                        <option value="">Escolha um motorista...</option>
                        ${motoristasDisponiveis.map(m => `
                            <option value="${m.id}">${m.nome} - Licença ${m.licenca}</option>
                        `).join('')}
                    </select>
                </div>

                <div class="flex space-x-4 mt-6">
                    <button type="submit" 
                        class="flex-1 bg-gradient-to-r from-yellow-400 to-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition">
                        <i class="fas fa-check mr-2"></i>Confirmar Atribuição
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
    
    document.getElementById('atribuirForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        
        const veiculoId = parseInt(formData.get('veiculoId'));
        const motoristaId = parseInt(formData.get('motoristaId'));
        
        // Atualizar serviço
        const servicos = JSON.parse(localStorage.getItem('servicos') || '[]');
        const index = servicos.findIndex(s => s.id === servicoId);
        servicos[index].veiculoId = veiculoId;
        servicos[index].motoristaId = motoristaId;
        servicos[index].estado = 'confirmado';
        localStorage.setItem('servicos', JSON.stringify(servicos));
        
        // Atualizar veículo
        const veiculos = JSON.parse(localStorage.getItem('veiculos') || '[]');
        const vIndex = veiculos.findIndex(v => v.id === veiculoId);
        veiculos[vIndex].estado = 'em-viagem';
        localStorage.setItem('veiculos', JSON.stringify(veiculos));
        
        // Atualizar motorista
        const motoristas = JSON.parse(localStorage.getItem('motoristas') || '[]');
        const mIndex = motoristas.findIndex(m => m.id === motoristaId);
        motoristas[mIndex].disponivel = false;
        localStorage.setItem('motoristas', JSON.stringify(motoristas));
        
        modal.remove();
        this.showToast('Veículo e motorista atribuídos com sucesso!', 'success');
        this.loadServicos();
    });
};

// Agendar Serviço (Funcionário)
NguameMakaSystem.prototype.loadAgendarServico = function() {
    this.loadSolicitarServico(); // Usar o mesmo formulário
};

// Pagamentos (Funcionário)
NguameMakaSystem.prototype.loadPagamentos = function() {
    const servicos = JSON.parse(localStorage.getItem('servicos') || '[]');
    const servicosPendentes = servicos.filter(s => s.pagamento === 'pendente');
    const mainContent = document.getElementById('mainContent');

    mainContent.innerHTML = `
        <div class="mb-6">
            <h1 class="text-3xl font-bold text-gray-800">Gestão de Pagamentos</h1>
            <p class="text-gray-600 mt-2">Confirme e registre os pagamentos dos clientes</p>
        </div>

        <div class="bg-white rounded-xl shadow-lg overflow-hidden">
            <div class="table-responsive">
                <table class="w-full">
                    <thead>
                        <tr>
                            <th>Cliente</th>
                            <th>Serviço</th>
                            <th>Data Viagem</th>
                            <th>Valor</th>
                            <th>Estado Pagamento</th>
                            <th class="text-center">Ações</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${servicosPendentes.map(s => `
                            <tr>
                                <td class="font-semibold">${s.clienteNome}</td>
                                <td>${s.rotaNome}</td>
                                <td>${this.formatDate(s.dataViagem)}</td>
                                <td class="font-semibold text-red-600">${this.formatCurrency(s.valor)}</td>
                                <td><span class="status-badge status-pendente">${s.pagamento}</span></td>
                                <td class="text-center">
                                    <button onclick="app.confirmarPagamentoFunc(${s.id})" 
                                        class="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded transition">
                                        <i class="fas fa-check mr-2"></i>Confirmar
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

NguameMakaSystem.prototype.confirmarPagamentoFunc = function(servicoId) {
    const servicos = JSON.parse(localStorage.getItem('servicos') || '[]');
    const servico = servicos.find(s => s.id === servicoId);
    
    if (confirm(`Confirmar pagamento de ${this.formatCurrency(servico.valor)} do cliente ${servico.clienteNome}?`)) {
        this.pagarServico(servicoId);
    }
};

// Notificações (Funcionário)
NguameMakaSystem.prototype.loadNotificacoes = function() {
    const mainContent = document.getElementById('mainContent');
    
    mainContent.innerHTML = `
        <div class="mb-6">
            <h1 class="text-3xl font-bold text-gray-800">Notificações</h1>
            <p class="text-gray-600 mt-2">Envie notificações para os clientes</p>
        </div>

        <div class="bg-white p-8 rounded-xl shadow-lg max-w-2xl mx-auto">
            <form id="notificacaoForm" class="space-y-4">
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Tipo de Notificação</label>
                    <select name="tipo" required
                        class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400">
                        <option value="">Selecione...</option>
                        <option value="confirmacao">Confirmação de Serviço</option>
                        <option value="lembrete">Lembrete de Viagem</option>
                        <option value="atraso">Notificação de Atraso</option>
                        <option value="conclusao">Conclusão de Viagem</option>
                    </select>
                </div>

                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Mensagem</label>
                    <textarea name="mensagem" rows="5" required
                        class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400"
                        placeholder="Digite a mensagem..."></textarea>
                </div>

                <button type="submit" 
                    class="w-full bg-gradient-to-r from-yellow-400 to-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition">
                    <i class="fas fa-paper-plane mr-2"></i>Enviar Notificação
                </button>
            </form>
        </div>
    `;

    document.getElementById('notificacaoForm').addEventListener('submit', (e) => {
        e.preventDefault();
        this.showToast('Notificação enviada com sucesso!', 'success');
        e.target.reset();
    });
};