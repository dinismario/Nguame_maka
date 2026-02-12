// Módulos adicionais do Sistema Nguame Maka

// Gestão de Veículos
NguameMakaSystem.prototype.loadVeiculos = function() {
    const veiculos = JSON.parse(localStorage.getItem('veiculos') || '[]');
    const mainContent = document.getElementById('mainContent');

    mainContent.innerHTML = `
        <div class="mb-6 flex items-center justify-between">
            <div>
                <h1 class="text-3xl font-bold text-gray-800">Gestão de Veículos</h1>
                <p class="text-gray-600 mt-2">Gerencie a frota de veículos da empresa</p>
            </div>
            <button onclick="app.showAddVeiculoModal()" 
                class="bg-gradient-to-r from-yellow-400 to-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition transform hover:scale-105">
                <i class="fas fa-plus mr-2"></i>Adicionar Veículo
            </button>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            ${veiculos.map(v => `
                <div class="bg-white rounded-xl shadow-lg overflow-hidden card-hover">
                    <div class="bg-gradient-to-r from-yellow-400 to-red-600 p-4 text-white">
                        <div class="flex items-center justify-between">
                            <div>
                                <h3 class="text-xl font-bold">${v.modelo}</h3>
                                <p class="text-sm opacity-90">${v.matricula}</p>
                            </div>
                            <i class="fas fa-${this.getVehicleIcon(v.tipo)} text-3xl"></i>
                        </div>
                    </div>
                    <div class="p-6">
                        <div class="space-y-3">
                            <div class="flex items-center justify-between">
                                <span class="text-gray-600">Tipo:</span>
                                <span class="font-semibold">${v.tipo}</span>
                            </div>
                            <div class="flex items-center justify-between">
                                <span class="text-gray-600">Capacidade:</span>
                                <span class="font-semibold">${v.capacidade} passageiros</span>
                            </div>
                            <div class="flex items-center justify-between">
                                <span class="text-gray-600">Quilometragem:</span>
                                <span class="font-semibold">${v.quilometragem.toLocaleString()} km</span>
                            </div>
                            <div class="flex items-center justify-between">
                                <span class="text-gray-600">Ano:</span>
                                <span class="font-semibold">${v.ano}</span>
                            </div>
                            <div class="flex items-center justify-between">
                                <span class="text-gray-600">Estado:</span>
                                <span class="status-badge status-${v.estado}">${this.getEstadoLabel(v.estado)}</span>
                            </div>
                        </div>
                        <div class="mt-6 flex space-x-2">
                            <button onclick="app.editVeiculo(${v.id})" 
                                class="flex-1 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition">
                                <i class="fas fa-edit mr-2"></i>Editar
                            </button>
                            <button onclick="app.deleteVeiculo(${v.id})" 
                                class="flex-1 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition">
                                <i class="fas fa-trash mr-2"></i>Excluir
                            </button>
                        </div>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
};

NguameMakaSystem.prototype.getVehicleIcon = function(tipo) {
    const icons = {
        'Van': 'shuttle-van',
        'Minibus': 'bus',
        'Autocarro': 'bus-alt'
    };
    return icons[tipo] || 'car';
};

NguameMakaSystem.prototype.getEstadoLabel = function(estado) {
    const labels = {
        'disponivel': 'Disponível',
        'em-viagem': 'Em Viagem',
        'manutencao': 'Manutenção'
    };
    return labels[estado] || estado;
};

NguameMakaSystem.prototype.showAddVeiculoModal = function() {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal-content w-full max-w-2xl p-8">
            <div class="flex items-center justify-between mb-6">
                <h2 class="text-2xl font-bold text-gray-800">Adicionar Veículo</h2>
                <button onclick="this.closest('.modal-overlay').remove()" 
                    class="text-gray-400 hover:text-gray-600 text-2xl">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <form id="addVeiculoForm" class="space-y-4">
                <div class="grid grid-cols-2 gap-4">
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">Matrícula</label>
                        <input type="text" name="matricula" required
                            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400"
                            placeholder="LD-00-00-AO">
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">Modelo</label>
                        <input type="text" name="modelo" required
                            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400"
                            placeholder="Toyota Hiace">
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">Tipo</label>
                        <select name="tipo" required
                            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400">
                            <option value="">Selecione...</option>
                            <option value="Van">Van</option>
                            <option value="Minibus">Minibus</option>
                            <option value="Autocarro">Autocarro</option>
                        </select>
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">Capacidade</label>
                        <input type="number" name="capacidade" required min="1"
                            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400"
                            placeholder="14">
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">Ano</label>
                        <input type="number" name="ano" required min="1990" max="2026"
                            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400"
                            placeholder="2020">
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">Quilometragem</label>
                        <input type="number" name="quilometragem" required min="0"
                            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400"
                            placeholder="45000">
                    </div>
                    <div class="col-span-2">
                        <label class="block text-sm font-medium text-gray-700 mb-2">Estado</label>
                        <select name="estado" required
                            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400">
                            <option value="disponivel">Disponível</option>
                            <option value="em-viagem">Em Viagem</option>
                            <option value="manutencao">Manutenção</option>
                        </select>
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
    
    document.getElementById('addVeiculoForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const veiculos = JSON.parse(localStorage.getItem('veiculos') || '[]');
        
        const novoVeiculo = {
            id: Date.now(),
            matricula: formData.get('matricula'),
            modelo: formData.get('modelo'),
            tipo: formData.get('tipo'),
            capacidade: parseInt(formData.get('capacidade')),
            ano: parseInt(formData.get('ano')),
            quilometragem: parseInt(formData.get('quilometragem')),
            estado: formData.get('estado')
        };
        
        veiculos.push(novoVeiculo);
        localStorage.setItem('veiculos', JSON.stringify(veiculos));
        
        modal.remove();
        this.showToast('Veículo adicionado com sucesso!', 'success');
        this.loadVeiculos();
    });
};

NguameMakaSystem.prototype.deleteVeiculo = function(id) {
    if (confirm('Tem certeza que deseja excluir este veículo?')) {
        const veiculos = JSON.parse(localStorage.getItem('veiculos') || '[]');
        const filtered = veiculos.filter(v => v.id !== id);
        localStorage.setItem('veiculos', JSON.stringify(filtered));
        this.showToast('Veículo excluído com sucesso!', 'success');
        this.loadVeiculos();
    }
};

// Gestão de Motoristas
NguameMakaSystem.prototype.loadMotoristas = function() {
    const motoristas = JSON.parse(localStorage.getItem('motoristas') || '[]');
    const mainContent = document.getElementById('mainContent');

    mainContent.innerHTML = `
        <div class="mb-6 flex items-center justify-between">
            <div>
                <h1 class="text-3xl font-bold text-gray-800">Gestão de Motoristas</h1>
                <p class="text-gray-600 mt-2">Gerencie os motoristas da empresa</p>
            </div>
            <button onclick="app.showAddMotoristaModal()" 
                class="bg-gradient-to-r from-yellow-400 to-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition transform hover:scale-105">
                <i class="fas fa-plus mr-2"></i>Adicionar Motorista
            </button>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            ${motoristas.map(m => `
                <div class="bg-white rounded-xl shadow-lg overflow-hidden card-hover">
                    <div class="bg-gradient-to-r from-gray-700 to-black p-6 text-white">
                        <div class="flex items-center space-x-4">
                            <div class="bg-white bg-opacity-20 p-4 rounded-full">
                                <i class="fas fa-user text-3xl"></i>
                            </div>
                            <div>
                                <h3 class="text-xl font-bold">${m.nome}</h3>
                                <p class="text-sm opacity-90">${m.email}</p>
                            </div>
                        </div>
                    </div>
                    <div class="p-6">
                        <div class="space-y-3">
                            <div class="flex items-center justify-between">
                                <span class="text-gray-600">Telefone:</span>
                                <span class="font-semibold">${m.telefone}</span>
                            </div>
                            <div class="flex items-center justify-between">
                                <span class="text-gray-600">Licença:</span>
                                <span class="font-semibold">${m.licenca}</span>
                            </div>
                            <div class="flex items-center justify-between">
                                <span class="text-gray-600">Categoria:</span>
                                <span class="font-semibold">${m.categoria}</span>
                            </div>
                            <div class="flex items-center justify-between">
                                <span class="text-gray-600">Validade:</span>
                                <span class="font-semibold">${this.formatDate(m.validade)}</span>
                            </div>
                            <div class="flex items-center justify-between">
                                <span class="text-gray-600">Estado:</span>
                                <span class="status-badge ${m.disponivel ? 'status-disponivel' : 'status-em-viagem'}">
                                    ${m.disponivel ? 'Disponível' : 'Ocupado'}
                                </span>
                            </div>
                        </div>
                        <div class="mt-6 flex space-x-2">
                            <button onclick="app.editMotorista(${m.id})" 
                                class="flex-1 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition">
                                <i class="fas fa-edit mr-2"></i>Editar
                            </button>
                            <button onclick="app.deleteMotorista(${m.id})" 
                                class="flex-1 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition">
                                <i class="fas fa-trash mr-2"></i>Excluir
                            </button>
                        </div>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
};

NguameMakaSystem.prototype.showAddMotoristaModal = function() {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal-content w-full max-w-2xl p-8">
            <div class="flex items-center justify-between mb-6">
                <h2 class="text-2xl font-bold text-gray-800">Adicionar Motorista</h2>
                <button onclick="this.closest('.modal-overlay').remove()" 
                    class="text-gray-400 hover:text-gray-600 text-2xl">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <form id="addMotoristaForm" class="space-y-4">
                <div class="grid grid-cols-2 gap-4">
                    <div class="col-span-2">
                        <label class="block text-sm font-medium text-gray-700 mb-2">Nome Completo</label>
                        <input type="text" name="nome" required
                            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400"
                            placeholder="Nome do motorista">
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">Email</label>
                        <input type="email" name="email" required
                            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400"
                            placeholder="email@exemplo.com">
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">Telefone</label>
                        <input type="tel" name="telefone" required
                            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400"
                            placeholder="+244 923 456 789">
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">Número da Licença</label>
                        <input type="text" name="licenca" required
                            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400"
                            placeholder="A123456789">
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">Categoria</label>
                        <select name="categoria" required
                            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400">
                            <option value="">Selecione...</option>
                            <option value="B">B (Ligeiros)</option>
                            <option value="C">C (Pesados)</option>
                            <option value="D">D (Passageiros)</option>
                        </select>
                    </div>
                    <div class="col-span-2">
                        <label class="block text-sm font-medium text-gray-700 mb-2">Validade da Licença</label>
                        <input type="date" name="validade" required
                            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400">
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
    
    document.getElementById('addMotoristaForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const motoristas = JSON.parse(localStorage.getItem('motoristas') || '[]');
        
        const novoMotorista = {
            id: Date.now(),
            nome: formData.get('nome'),
            email: formData.get('email'),
            telefone: formData.get('telefone'),
            licenca: formData.get('licenca'),
            categoria: formData.get('categoria'),
            validade: formData.get('validade'),
            disponivel: true
        };
        
        motoristas.push(novoMotorista);
        localStorage.setItem('motoristas', JSON.stringify(motoristas));
        
        modal.remove();
        this.showToast('Motorista adicionado com sucesso!', 'success');
        this.loadMotoristas();
    });
};

NguameMakaSystem.prototype.deleteMotorista = function(id) {
    if (confirm('Tem certeza que deseja excluir este motorista?')) {
        const motoristas = JSON.parse(localStorage.getItem('motoristas') || '[]');
        const filtered = motoristas.filter(m => m.id !== id);
        localStorage.setItem('motoristas', JSON.stringify(filtered));
        this.showToast('Motorista excluído com sucesso!', 'success');
        this.loadMotoristas();
    }
};

// Gestão de Rotas
NguameMakaSystem.prototype.loadRotas = function() {
    const rotas = JSON.parse(localStorage.getItem('rotas') || '[]');
    const mainContent = document.getElementById('mainContent');

    mainContent.innerHTML = `
        <div class="mb-6 flex items-center justify-between">
            <div>
                <h1 class="text-3xl font-bold text-gray-800">Gestão de Rotas</h1>
                <p class="text-gray-600 mt-2">Gerencie as rotas de transporte</p>
            </div>
            <button onclick="app.showAddRotaModal()" 
                class="bg-gradient-to-r from-yellow-400 to-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition transform hover:scale-105">
                <i class="fas fa-plus mr-2"></i>Adicionar Rota
            </button>
        </div>

        <div class="bg-white rounded-xl shadow-lg overflow-hidden">
            <div class="table-responsive">
                <table class="w-full">
                    <thead>
                        <tr>
                            <th>Rota</th>
                            <th>Origem</th>
                            <th>Destino</th>
                            <th>Distância</th>
                            <th>Duração</th>
                            <th>Preço</th>
                            <th class="text-center">Ações</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${rotas.map(r => `
                            <tr>
                                <td class="font-semibold">${r.nome}</td>
                                <td>${r.origem}</td>
                                <td>${r.destino}</td>
                                <td>${r.distancia} km</td>
                                <td>${r.duracao}</td>
                                <td class="font-semibold">${this.formatCurrency(r.preco)}</td>
                                <td class="text-center">
                                    <button onclick="app.editRota(${r.id})" 
                                        class="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded transition mr-2">
                                        <i class="fas fa-edit"></i>
                                    </button>
                                    <button onclick="app.deleteRota(${r.id})" 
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

NguameMakaSystem.prototype.showAddRotaModal = function() {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal-content w-full max-w-2xl p-8">
            <div class="flex items-center justify-between mb-6">
                <h2 class="text-2xl font-bold text-gray-800">Adicionar Rota</h2>
                <button onclick="this.closest('.modal-overlay').remove()" 
                    class="text-gray-400 hover:text-gray-600 text-2xl">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <form id="addRotaForm" class="space-y-4">
                <div class="grid grid-cols-2 gap-4">
                    <div class="col-span-2">
                        <label class="block text-sm font-medium text-gray-700 mb-2">Nome da Rota</label>
                        <input type="text" name="nome" required
                            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400"
                            placeholder="Luanda - Benguela">
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">Origem</label>
                        <input type="text" name="origem" required
                            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400"
                            placeholder="Luanda">
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">Destino</label>
                        <input type="text" name="destino" required
                            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400"
                            placeholder="Benguela">
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">Distância (km)</label>
                        <input type="number" name="distancia" required min="1"
                            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400"
                            placeholder="629">
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">Duração</label>
                        <input type="text" name="duracao" required
                            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400"
                            placeholder="9h">
                    </div>
                    <div class="col-span-2">
                        <label class="block text-sm font-medium text-gray-700 mb-2">Preço (AOA)</label>
                        <input type="number" name="preco" required min="1"
                            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400"
                            placeholder="8000">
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
    
    document.getElementById('addRotaForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const rotas = JSON.parse(localStorage.getItem('rotas') || '[]');
        
        const novaRota = {
            id: Date.now(),
            nome: formData.get('nome'),
            origem: formData.get('origem'),
            destino: formData.get('destino'),
            distancia: parseInt(formData.get('distancia')),
            duracao: formData.get('duracao'),
            preco: parseInt(formData.get('preco'))
        };
        
        rotas.push(novaRota);
        localStorage.setItem('rotas', JSON.stringify(rotas));
        
        modal.remove();
        this.showToast('Rota adicionada com sucesso!', 'success');
        this.loadRotas();
    });
};

NguameMakaSystem.prototype.deleteRota = function(id) {
    if (confirm('Tem certeza que deseja excluir esta rota?')) {
        const rotas = JSON.parse(localStorage.getItem('rotas') || '[]');
        const filtered = rotas.filter(r => r.id !== id);
        localStorage.setItem('rotas', JSON.stringify(filtered));
        this.showToast('Rota excluída com sucesso!', 'success');
        this.loadRotas();
    }
};