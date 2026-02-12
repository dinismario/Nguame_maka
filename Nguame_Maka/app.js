// Sistema de Gestão de Transporte - Nguame Maka
// Simulação de banco de dados local (localStorage)

class NguameMakaSystem {
    constructor() {
        this.currentUser = null;
        this.init();
    }

    init() {
        // Inicializar dados de demonstração
        this.initDemoData();
        
        // Event listeners
        this.setupEventListeners();
        
        // Verificar se há usuário logado
        this.checkAuth();
    }

    initDemoData() {
        // Verificar se já existem dados
        if (!localStorage.getItem('users')) {
            const users = [
                {
                    id: 1,
                    nome: 'Admin Gestor',
                    email: 'gestor@nguame.ao',
                    senha: 'gestor123', // Em produção, usar hash
                    tipo: 'gestor',
                    telefone: '+244 923 456 789'
                },
                {
                    id: 2,
                    nome: 'João Funcionário',
                    email: 'func@nguame.ao',
                    senha: 'func123',
                    tipo: 'funcionario',
                    telefone: '+244 923 456 790'
                },
                {
                    id: 3,
                    nome: 'Maria Cliente',
                    email: 'cliente@nguame.ao',
                    senha: 'cliente123',
                    tipo: 'cliente',
                    telefone: '+244 923 456 791'
                }
            ];
            localStorage.setItem('users', JSON.stringify(users));
        }

        if (!localStorage.getItem('veiculos')) {
            const veiculos = [
                {
                    id: 1,
                    matricula: 'LD-25-34-AO',
                    modelo: 'Toyota Hiace',
                    tipo: 'Van',
                    capacidade: 14,
                    estado: 'disponivel',
                    quilometragem: 45000,
                    ano: 2020
                },
                {
                    id: 2,
                    matricula: 'LD-89-56-AO',
                    modelo: 'Mercedes Sprinter',
                    tipo: 'Minibus',
                    capacidade: 20,
                    estado: 'em-viagem',
                    quilometragem: 78000,
                    ano: 2019
                },
                {
                    id: 3,
                    matricula: 'LD-12-78-AO',
                    modelo: 'Hyundai County',
                    tipo: 'Autocarro',
                    capacidade: 30,
                    estado: 'manutencao',
                    quilometragem: 120000,
                    ano: 2018
                }
            ];
            localStorage.setItem('veiculos', JSON.stringify(veiculos));
        }

        if (!localStorage.getItem('motoristas')) {
            const motoristas = [
                {
                    id: 1,
                    nome: 'Carlos Alberto',
                    telefone: '+244 923 111 222',
                    email: 'carlos@nguame.ao',
                    licenca: 'A123456789',
                    validade: '2026-12-31',
                    categoria: 'D',
                    disponivel: true
                },
                {
                    id: 2,
                    nome: 'Pedro Santos',
                    telefone: '+244 923 333 444',
                    email: 'pedro@nguame.ao',
                    licenca: 'B987654321',
                    validade: '2025-08-15',
                    categoria: 'D',
                    disponivel: false
                }
            ];
            localStorage.setItem('motoristas', JSON.stringify(motoristas));
        }

        if (!localStorage.getItem('rotas')) {
            const rotas = [
                {
                    id: 1,
                    nome: 'Luanda - Benguela',
                    origem: 'Luanda',
                    destino: 'Benguela',
                    distancia: 629,
                    duracao: '9h',
                    preco: 8000
                },
                {
                    id: 2,
                    nome: 'Luanda - Huambo',
                    origem: 'Luanda',
                    destino: 'Huambo',
                    distancia: 543,
                    duracao: '8h',
                    preco: 7000
                },
                {
                    id: 3,
                    nome: 'Luanda - Lobito',
                    origem: 'Luanda',
                    destino: 'Lobito',
                    distancia: 615,
                    duracao: '8h 30m',
                    preco: 7500
                }
            ];
            localStorage.setItem('rotas', JSON.stringify(rotas));
        }

        if (!localStorage.getItem('servicos')) {
            const servicos = [
                {
                    id: 1,
                    clienteId: 3,
                    clienteNome: 'Maria Cliente',
                    rotaId: 1,
                    rotaNome: 'Luanda - Benguela',
                    veiculoId: null,
                    motoristaId: null,
                    dataViagem: '2026-02-10',
                    passageiros: 2,
                    valor: 16000,
                    estado: 'pendente',
                    pagamento: 'pendente',
                    dataSolicitacao: '2026-02-05'
                }
            ];
            localStorage.setItem('servicos', JSON.stringify(servicos));
        }

        if (!localStorage.getItem('financeiro')) {
            const financeiro = [
                {
                    id: 1,
                    tipo: 'receita',
                    categoria: 'Serviço de Transporte',
                    descricao: 'Viagem Luanda-Benguela',
                    valor: 16000,
                    data: '2026-02-01',
                    servicoId: 1
                },
                {
                    id: 2,
                    tipo: 'despesa',
                    categoria: 'Combustível',
                    descricao: 'Abastecimento veículo LD-25-34-AO',
                    valor: 3500,
                    data: '2026-02-01'
                },
                {
                    id: 3,
                    tipo: 'despesa',
                    categoria: 'Manutenção',
                    descricao: 'Troca de pneus LD-12-78-AO',
                    valor: 5000,
                    data: '2026-02-03'
                }
            ];
            localStorage.setItem('financeiro', JSON.stringify(financeiro));
        }
    }

    setupEventListeners() {
        // Login
        const loginForm = document.getElementById('loginForm');
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => this.handleLogin(e));
        }

        // Logout
        const logoutBtn = document.getElementById('logoutBtn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => this.handleLogout());
        }

        // Show register (para implementação futura)
        const showRegister = document.getElementById('showRegister');
        if (showRegister) {
            showRegister.addEventListener('click', (e) => {
                e.preventDefault();
                this.showToast('Funcionalidade em desenvolvimento', 'info');
            });
        }
    }

    checkAuth() {
        const savedUser = localStorage.getItem('currentUser');
        if (savedUser) {
            this.currentUser = JSON.parse(savedUser);
            this.showDashboard();
        }
    }

    handleLogin(e) {
        e.preventDefault();
        
        const email = document.getElementById('loginEmail').value;
        const senha = document.getElementById('loginPassword').value;
        const tipo = document.getElementById('userType').value;

        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const user = users.find(u => 
            u.email === email && 
            u.senha === senha && 
            u.tipo === tipo
        );

        if (user) {
            this.currentUser = user;
            localStorage.setItem('currentUser', JSON.stringify(user));
            this.showToast('Login realizado com sucesso!', 'success');
            setTimeout(() => this.showDashboard(), 1000);
        } else {
            this.showToast('Credenciais inválidas!', 'error');
        }
    }

    handleLogout() {
        localStorage.removeItem('currentUser');
        this.currentUser = null;
        document.getElementById('dashboardPage').classList.add('hidden');
        document.getElementById('loginPage').classList.remove('hidden');
        this.showToast('Sessão encerrada', 'info');
    }

    showDashboard() {
        document.getElementById('loginPage').classList.add('hidden');
        document.getElementById('dashboardPage').classList.remove('hidden');
        
        // Atualizar informações do usuário
        document.getElementById('userName').textContent = this.currentUser.nome;
        document.getElementById('userRole').textContent = this.getUserRoleLabel(this.currentUser.tipo);
        
        // Carregar menu lateral
        this.loadSidebar();
        
        // Carregar dashboard inicial
        this.loadDashboardHome();
    }

    getUserRoleLabel(tipo) {
        const labels = {
            'cliente': 'Cliente',
            'funcionario': 'Funcionário',
            'gestor': 'Gestor'
        };
        return labels[tipo] || tipo;
    }

    loadSidebar() {
        const sidebar = document.getElementById('sidebar').querySelector('nav');
        let menuItems = [];

        if (this.currentUser.tipo === 'gestor') {
            menuItems = [
                { icon: 'fa-home', text: 'Dashboard', action: 'dashboard' },
                { icon: 'fa-car', text: 'Gestão de Veículos', action: 'veiculos' },
                { icon: 'fa-users', text: 'Gestão de Motoristas', action: 'motoristas' },
                { icon: 'fa-route', text: 'Rotas', action: 'rotas' },
                { icon: 'fa-clipboard-list', text: 'Serviços', action: 'servicos' },
                { icon: 'fa-chart-line', text: 'Financeiro', action: 'financeiro' },
                { icon: 'fa-file-alt', text: 'Relatórios', action: 'relatorios' }
            ];
        } else if (this.currentUser.tipo === 'funcionario') {
            menuItems = [
                { icon: 'fa-home', text: 'Dashboard', action: 'dashboard' },
                { icon: 'fa-calendar-plus', text: 'Agendar Serviço', action: 'agendar' },
                { icon: 'fa-clipboard-list', text: 'Serviços', action: 'servicos' },
                { icon: 'fa-money-check', text: 'Pagamentos', action: 'pagamentos' },
                { icon: 'fa-bell', text: 'Notificações', action: 'notificacoes' }
            ];
        } else if (this.currentUser.tipo === 'cliente') {
            menuItems = [
                { icon: 'fa-home', text: 'Início', action: 'dashboard' },
                { icon: 'fa-plus-circle', text: 'Solicitar Serviço', action: 'solicitar' },
                { icon: 'fa-list', text: 'Meus Serviços', action: 'meus-servicos' },
                { icon: 'fa-wallet', text: 'Pagamentos', action: 'meus-pagamentos' }
            ];
        }

        sidebar.innerHTML = menuItems.map(item => `
            <a href="#" class="sidebar-link" data-action="${item.action}">
                <i class="fas ${item.icon}"></i>
                <span>${item.text}</span>
            </a>
        `).join('');

        // Adicionar event listeners
        sidebar.querySelectorAll('.sidebar-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                sidebar.querySelectorAll('.sidebar-link').forEach(l => l.classList.remove('active'));
                link.classList.add('active');
                const action = link.dataset.action;
                this.loadContent(action);
            });
        });

        // Ativar primeiro item
        sidebar.querySelector('.sidebar-link').classList.add('active');
    }

    loadContent(action) {
        const mainContent = document.getElementById('mainContent');
        
        switch(action) {
            case 'dashboard':
                this.loadDashboardHome();
                break;
            case 'veiculos':
                this.loadVeiculos();
                break;
            case 'motoristas':
                this.loadMotoristas();
                break;
            case 'rotas':
                this.loadRotas();
                break;
            case 'servicos':
                this.loadServicos();
                break;
            case 'financeiro':
                this.loadFinanceiro();
                break;
            case 'relatorios':
                this.loadRelatorios();
                break;
            case 'agendar':
                this.loadAgendarServico();
                break;
            case 'pagamentos':
                this.loadPagamentos();
                break;
            case 'notificacoes':
                this.loadNotificacoes();
                break;
            case 'solicitar':
                this.loadSolicitarServico();
                break;
            case 'meus-servicos':
                this.loadMeusServicos();
                break;
            case 'meus-pagamentos':
                this.loadMeusPagamentos();
                break;
            default:
                mainContent.innerHTML = '<p>Página em desenvolvimento</p>';
        }
    }

    loadDashboardHome() {
        const mainContent = document.getElementById('mainContent');
        
        if (this.currentUser.tipo === 'gestor') {
            this.loadGestorDashboard();
        } else if (this.currentUser.tipo === 'funcionario') {
            this.loadFuncionarioDashboard();
        } else {
            this.loadClienteDashboard();
        }
    }

    loadGestorDashboard() {
        const veiculos = JSON.parse(localStorage.getItem('veiculos') || '[]');
        const motoristas = JSON.parse(localStorage.getItem('motoristas') || '[]');
        const servicos = JSON.parse(localStorage.getItem('servicos') || '[]');
        const financeiro = JSON.parse(localStorage.getItem('financeiro') || '[]');

        const veiculosDisponiveis = veiculos.filter(v => v.estado === 'disponivel').length;
        const servicosHoje = servicos.filter(s => s.dataViagem === new Date().toISOString().split('T')[0]).length;
        
        const receitas = financeiro.filter(f => f.tipo === 'receita').reduce((sum, f) => sum + f.valor, 0);
        const despesas = financeiro.filter(f => f.tipo === 'despesa').reduce((sum, f) => sum + f.valor, 0);
        const lucro = receitas - despesas;

        const mainContent = document.getElementById('mainContent');
        mainContent.innerHTML = `
            <div class="mb-6">
                <h1 class="text-3xl font-bold text-gray-800">Dashboard do Gestor</h1>
                <p class="text-gray-600 mt-2">Visão geral do sistema de transporte</p>
            </div>

            <!-- Cards de Estatísticas -->
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <div class="stat-card bg-gradient-to-br from-yellow-400 to-yellow-500 text-white">
                    <div class="flex items-center justify-between">
                        <div>
                            <p class="text-yellow-100 text-sm">Veículos Disponíveis</p>
                            <h3 class="text-3xl font-bold mt-2">${veiculosDisponiveis}</h3>
                        </div>
                        <div class="bg-white bg-opacity-30 p-4 rounded-full">
                            <i class="fas fa-car text-3xl"></i>
                        </div>
                    </div>
                </div>

                <div class="stat-card bg-gradient-to-br from-red-500 to-red-600 text-white">
                    <div class="flex items-center justify-between">
                        <div>
                            <p class="text-red-100 text-sm">Motoristas Ativos</p>
                            <h3 class="text-3xl font-bold mt-2">${motoristas.filter(m => m.disponivel).length}</h3>
                        </div>
                        <div class="bg-white bg-opacity-30 p-4 rounded-full">
                            <i class="fas fa-users text-3xl"></i>
                        </div>
                    </div>
                </div>

                <div class="stat-card bg-gradient-to-br from-blue-500 to-blue-600 text-white">
                    <div class="flex items-center justify-between">
                        <div>
                            <p class="text-blue-100 text-sm">Serviços Hoje</p>
                            <h3 class="text-3xl font-bold mt-2">${servicosHoje}</h3>
                        </div>
                        <div class="bg-white bg-opacity-30 p-4 rounded-full">
                            <i class="fas fa-calendar-day text-3xl"></i>
                        </div>
                    </div>
                </div>

                <div class="stat-card bg-gradient-to-br from-green-500 to-green-600 text-white">
                    <div class="flex items-center justify-between">
                        <div>
                            <p class="text-green-100 text-sm">Lucro Líquido</p>
                            <h3 class="text-3xl font-bold mt-2">${this.formatCurrency(lucro)}</h3>
                        </div>
                        <div class="bg-white bg-opacity-30 p-4 rounded-full">
                            <i class="fas fa-chart-line text-3xl"></i>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Gráficos -->
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                <div class="bg-white p-6 rounded-xl shadow-lg">
                    <h3 class="text-lg font-semibold text-gray-800 mb-4">Receitas vs Despesas</h3>
                    <canvas id="financeChart"></canvas>
                </div>

                <div class="bg-white p-6 rounded-xl shadow-lg">
                    <h3 class="text-lg font-semibold text-gray-800 mb-4">Estado dos Veículos</h3>
                    <canvas id="vehicleChart"></canvas>
                </div>
            </div>

            <!-- Serviços Recentes -->
            <div class="bg-white p-6 rounded-xl shadow-lg">
                <h3 class="text-lg font-semibold text-gray-800 mb-4">Serviços Recentes</h3>
                <div class="table-responsive">
                    <table class="w-full">
                        <thead>
                            <tr>
                                <th>Cliente</th>
                                <th>Rota</th>
                                <th>Data</th>
                                <th>Valor</th>
                                <th>Estado</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${servicos.slice(0, 5).map(s => `
                                <tr>
                                    <td>${s.clienteNome}</td>
                                    <td>${s.rotaNome}</td>
                                    <td>${this.formatDate(s.dataViagem)}</td>
                                    <td>${this.formatCurrency(s.valor)}</td>
                                    <td><span class="status-badge status-${s.estado}">${s.estado}</span></td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        `;

        this.renderCharts(veiculos, financeiro);
    }

    loadFuncionarioDashboard() {
        const servicos = JSON.parse(localStorage.getItem('servicos') || '[]');
        const servicosPendentes = servicos.filter(s => s.estado === 'pendente').length;
        const servicosHoje = servicos.filter(s => s.dataViagem === new Date().toISOString().split('T')[0]).length;

        const mainContent = document.getElementById('mainContent');
        mainContent.innerHTML = `
            <div class="mb-6">
                <h1 class="text-3xl font-bold text-gray-800">Dashboard do Funcionário</h1>
                <p class="text-gray-600 mt-2">Bem-vindo, ${this.currentUser.nome}</p>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div class="stat-card bg-gradient-to-br from-yellow-400 to-yellow-500 text-white">
                    <div class="flex items-center justify-between">
                        <div>
                            <p class="text-yellow-100 text-sm">Pendentes</p>
                            <h3 class="text-3xl font-bold mt-2">${servicosPendentes}</h3>
                        </div>
                        <div class="bg-white bg-opacity-30 p-4 rounded-full">
                            <i class="fas fa-clock text-3xl"></i>
                        </div>
                    </div>
                </div>

                <div class="stat-card bg-gradient-to-br from-red-500 to-red-600 text-white">
                    <div class="flex items-center justify-between">
                        <div>
                            <p class="text-red-100 text-sm">Hoje</p>
                            <h3 class="text-3xl font-bold mt-2">${servicosHoje}</h3>
                        </div>
                        <div class="bg-white bg-opacity-30 p-4 rounded-full">
                            <i class="fas fa-calendar-day text-3xl"></i>
                        </div>
                    </div>
                </div>

                <div class="stat-card bg-gradient-to-br from-green-500 to-green-600 text-white">
                    <div class="flex items-center justify-between">
                        <div>
                            <p class="text-green-100 text-sm">Total Serviços</p>
                            <h3 class="text-3xl font-bold mt-2">${servicos.length}</h3>
                        </div>
                        <div class="bg-white bg-opacity-30 p-4 rounded-full">
                            <i class="fas fa-list text-3xl"></i>
                        </div>
                    </div>
                </div>
            </div>

            <div class="bg-white p-6 rounded-xl shadow-lg">
                <h3 class="text-lg font-semibold text-gray-800 mb-4">Tarefas Pendentes</h3>
                <div class="space-y-4">
                    ${servicos.filter(s => s.estado === 'pendente').slice(0, 5).map(s => `
                        <div class="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
                            <div class="flex items-center space-x-4">
                                <div class="bg-yellow-100 p-3 rounded-full">
                                    <i class="fas fa-exclamation-circle text-yellow-600"></i>
                                </div>
                                <div>
                                    <p class="font-semibold text-gray-800">${s.clienteNome}</p>
                                    <p class="text-sm text-gray-600">${s.rotaNome} - ${this.formatDate(s.dataViagem)}</p>
                                </div>
                            </div>
                            <button class="bg-yellow-400 hover:bg-yellow-500 text-black px-4 py-2 rounded-lg font-semibold transition"
                                onclick="app.confirmarServico(${s.id})">
                                Processar
                            </button>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }

    loadClienteDashboard() {
        const servicos = JSON.parse(localStorage.getItem('servicos') || '[]');
        const meusServicos = servicos.filter(s => s.clienteId === this.currentUser.id);
        const pendentes = meusServicos.filter(s => s.estado === 'pendente').length;
        const confirmados = meusServicos.filter(s => s.estado === 'confirmado').length;

        const mainContent = document.getElementById('mainContent');
        mainContent.innerHTML = `
            <div class="mb-6">
                <h1 class="text-3xl font-bold text-gray-800">Bem-vindo, ${this.currentUser.nome}!</h1>
                <p class="text-gray-600 mt-2">Gerencie seus serviços de transporte</p>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div class="stat-card bg-gradient-to-br from-yellow-400 to-yellow-500 text-white">
                    <div class="flex items-center justify-between">
                        <div>
                            <p class="text-yellow-100 text-sm">Pendentes</p>
                            <h3 class="text-3xl font-bold mt-2">${pendentes}</h3>
                        </div>
                        <div class="bg-white bg-opacity-30 p-4 rounded-full">
                            <i class="fas fa-clock text-3xl"></i>
                        </div>
                    </div>
                </div>

                <div class="stat-card bg-gradient-to-br from-green-500 to-green-600 text-white">
                    <div class="flex items-center justify-between">
                        <div>
                            <p class="text-green-100 text-sm">Confirmados</p>
                            <h3 class="text-3xl font-bold mt-2">${confirmados}</h3>
                        </div>
                        <div class="bg-white bg-opacity-30 p-4 rounded-full">
                            <i class="fas fa-check-circle text-3xl"></i>
                        </div>
                    </div>
                </div>

                <div class="stat-card bg-gradient-to-br from-red-500 to-red-600 text-white">
                    <div class="flex items-center justify-between">
                        <div>
                            <p class="text-red-100 text-sm">Total</p>
                            <h3 class="text-3xl font-bold mt-2">${meusServicos.length}</h3>
                        </div>
                        <div class="bg-white bg-opacity-30 p-4 rounded-full">
                            <i class="fas fa-list text-3xl"></i>
                        </div>
                    </div>
                </div>
            </div>

            <div class="bg-white p-6 rounded-xl shadow-lg mb-6">
                <div class="flex items-center justify-between mb-4">
                    <h3 class="text-lg font-semibold text-gray-800">Ações Rápidas</h3>
                </div>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <button onclick="app.loadContent('solicitar')" 
                        class="bg-gradient-to-r from-yellow-400 to-red-600 text-white p-6 rounded-lg hover:shadow-lg transition transform hover:scale-105">
                        <i class="fas fa-plus-circle text-3xl mb-2"></i>
                        <p class="font-semibold">Solicitar Novo Serviço</p>
                    </button>
                    <button onclick="app.loadContent('meus-servicos')"
                        class="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-6 rounded-lg hover:shadow-lg transition transform hover:scale-105">
                        <i class="fas fa-list text-3xl mb-2"></i>
                        <p class="font-semibold">Ver Meus Serviços</p>
                    </button>
                </div>
            </div>

            <div class="bg-white p-6 rounded-xl shadow-lg">
                <h3 class="text-lg font-semibold text-gray-800 mb-4">Últimas Solicitações</h3>
                <div class="space-y-4">
                    ${meusServicos.slice(0, 5).map(s => `
                        <div class="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                            <div>
                                <p class="font-semibold text-gray-800">${s.rotaNome}</p>
                                <p class="text-sm text-gray-600">${this.formatDate(s.dataViagem)} - ${s.passageiros} passageiros</p>
                            </div>
                            <div class="text-right">
                                <p class="font-semibold text-gray-800">${this.formatCurrency(s.valor)}</p>
                                <span class="status-badge status-${s.estado}">${s.estado}</span>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }

    // Continuação no próximo arquivo...
    
    formatCurrency(value) {
        return new Intl.NumberFormat('pt-AO', {
            style: 'currency',
            currency: 'AOA',
            minimumFractionDigits: 0
        }).format(value);
    }

    formatDate(dateString) {
        const date = new Date(dateString);
        return new Intl.DateTimeFormat('pt-PT', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric'
        }).format(date);
    }

    showToast(message, type = 'info') {
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.innerHTML = `
            <div class="flex items-center">
                <i class="fas fa-${this.getToastIcon(type)} mr-3"></i>
                <span>${message}</span>
            </div>
        `;
        
        document.body.appendChild(toast);
        
        setTimeout(() => {
            toast.remove();
        }, 3000);
    }

    getToastIcon(type) {
        const icons = {
            success: 'check-circle',
            error: 'exclamation-circle',
            warning: 'exclamation-triangle',
            info: 'info-circle'
        };
        return icons[type] || 'info-circle';
    }

    renderCharts(veiculos, financeiro) {
        // Carregar Chart.js dinamicamente
        if (!window.Chart) {
            const script = document.createElement('script');
            script.src = 'https://cdn.jsdelivr.net/npm/chart.js';
            script.onload = () => this.createCharts(veiculos, financeiro);
            document.head.appendChild(script);
        } else {
            this.createCharts(veiculos, financeiro);
        }
    }

    createCharts(veiculos, financeiro) {
        // Gráfico Financeiro
        const financeCtx = document.getElementById('financeChart');
        if (financeCtx) {
            const receitas = financeiro.filter(f => f.tipo === 'receita').reduce((sum, f) => sum + f.valor, 0);
            const despesas = financeiro.filter(f => f.tipo === 'despesa').reduce((sum, f) => sum + f.valor, 0);

            new Chart(financeCtx, {
                type: 'doughnut',
                data: {
                    labels: ['Receitas', 'Despesas'],
                    datasets: [{
                        data: [receitas, despesas],
                        backgroundColor: ['#10B981', '#DC2626'],
                        borderWidth: 0
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            position: 'bottom'
                        }
                    }
                }
            });
        }

        // Gráfico de Veículos
        const vehicleCtx = document.getElementById('vehicleChart');
        if (vehicleCtx) {
            const estados = {
                disponivel: veiculos.filter(v => v.estado === 'disponivel').length,
                'em-viagem': veiculos.filter(v => v.estado === 'em-viagem').length,
                manutencao: veiculos.filter(v => v.estado === 'manutencao').length
            };

            new Chart(vehicleCtx, {
                type: 'bar',
                data: {
                    labels: ['Disponível', 'Em Viagem', 'Manutenção'],
                    datasets: [{
                        label: 'Veículos',
                        data: [estados.disponivel, estados['em-viagem'], estados.manutencao],
                        backgroundColor: ['#FCD34D', '#3B82F6', '#DC2626'],
                        borderWidth: 0
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            display: false
                        }
                    },
                    scales: {
                        y: {
                            beginAtZero: true,
                            ticks: {
                                stepSize: 1
                            }
                        }
                    }
                }
            });
        }
    }
}

// Inicializar aplicação
const app = new NguameMakaSystem();