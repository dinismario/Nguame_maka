# Sistema de Gestão de Transporte - Nguame Maka

## 📋 Descrição
Sistema web completo para gestão de transporte desenvolvido com HTML, CSS (TailwindCSS) e JavaScript puro. O sistema permite gerenciar veículos, motoristas, rotas, serviços e finanças da empresa Nguame Maka.

## 🎨 Design
- **Cores Primárias**: Amarelo (#FCD34D), Vermelho (#DC2626), Preto (#1F2937)
- **Interface Moderna**: Design responsivo e intuitivo
- **Experiência do Utilizador**: Navegação simples e interativa

## 👥 Tipos de Utilizadores

### 1. Cliente
**Funcionalidades:**
- ✅ Solicitar serviço de transporte
- 💳 Efetuar pagamento
- 📊 Consultar estado do serviço
- 📜 Ver histórico de serviços
- 💰 Ver histórico de pagamentos

**Credenciais de Demonstração:**
- Email: cliente@nguame.ao
- Senha: cliente123

### 2. Funcionário
**Funcionalidades:**
- 📅 Agendar serviço
- ✅ Confirmar pagamento
- 💵 Registar pagamento
- 🔔 Enviar notificações ao cliente
- 📋 Gerir solicitações pendentes

**Credenciais de Demonstração:**
- Email: func@nguame.ao
- Senha: func123

### 3. Gestor (Administrador)
**Funcionalidades:**
- 🚗 Atribuir veículo e motorista
- 🚙 Gerir frota de veículos (CRUD completo)
- 🛣️ Gerir rotas (CRUD completo)
- 👨‍✈️ Gerir motoristas (CRUD completo)
- 📊 Atualizar estado do serviço
- 📈 Emitir relatórios operacionais
- 💰 Gestão financeira completa
- 📊 Dashboard com estatísticas em tempo real

**Credenciais de Demonstração:**
- Email: gestor@nguame.ao
- Senha: gestor123

## 🚀 Funcionalidades Principais

### 1. Autenticação
- Sistema de login seguro
- Controle de acesso por tipo de utilizador
- Validação de credenciais

### 2. Gestão de Veículos
- Cadastro completo (matrícula, modelo, tipo, capacidade)
- Controle de estado (disponível, em viagem, manutenção)
- Acompanhamento de quilometragem
- Interface visual com cards informativos

### 3. Gestão de Motoristas
- Cadastro de dados pessoais
- Gestão de licenças (número, categoria, validade)
- Controle de disponibilidade
- Histórico de viagens

### 4. Gestão de Rotas
- Cadastro de rotas (origem, destino, distância)
- Definição de preços por passageiro
- Tempo estimado de viagem

### 5. Gestão de Serviços
- Solicitação de serviços pelos clientes
- Atribuição de veículo e motorista
- Acompanhamento de estado
- Controle de pagamentos

### 6. Gestão Financeira
- Registro de receitas e despesas
- Cálculo automático de lucro líquido
- Relatórios financeiros por período
- Categorização de transações
- Filtros avançados (período, tipo, data)

### 7. Dashboard
- Estatísticas em tempo real
- Gráficos interativos (Chart.js)
- Visão geral da operação
- Cards informativos

### 8. Relatórios
- Relatório de Frota
- Relatório de Motoristas
- Relatório de Serviços
- Relatório Financeiro
- Relatório de Rotas
- Relatório Completo
- Exportação em HTML

## 🛠️ Tecnologias Utilizadas

### Frontend
- **HTML5**: Estrutura semântica
- **CSS3**: Estilos customizados
- **TailwindCSS**: Framework CSS (via CDN)
- **JavaScript (ES6+)**: Lógica da aplicação
- **Font Awesome**: Ícones
- **Chart.js**: Gráficos e visualizações

### Armazenamento
- **LocalStorage**: Persistência de dados local

## 📁 Estrutura de Arquivos

```
nguame-maka/
│
├── index.html              # Página principal
├── styles.css              # Estilos personalizados
├── app.js                  # Lógica principal e autenticação
├── app-modules.js          # Módulos de gestão (veículos, motoristas, rotas)
├── app-servicos.js         # Gestão de serviços e funcionalidades de cliente
├── app-financeiro.js       # Gestão financeira e relatórios
└── README.md              # Documentação
```

## 🚀 Como Usar

### 1. Instalação
Não é necessária instalação. Basta abrir o arquivo `index.html` em um navegador moderno.

### 2. Primeiro Acesso
O sistema já vem com dados de demonstração pré-carregados:
- 3 Utilizadores (Cliente, Funcionário, Gestor)
- 3 Veículos
- 2 Motoristas
- 3 Rotas
- Serviços de exemplo
- Transações financeiras

### 3. Login
1. Abra o `index.html` no navegador
2. Selecione o tipo de utilizador
3. Use as credenciais de demonstração
4. Clique em "Entrar"

### 4. Navegação
- Use o menu lateral para navegar entre as funcionalidades
- Cada tipo de utilizador tem acesso a diferentes módulos
- Os cards e botões são interativos e autoexplicativos

## 💡 Funcionalidades Detalhadas

### Para Clientes
1. **Solicitar Serviço**:
   - Escolha a rota desejada
   - Selecione a data da viagem
   - Informe o número de passageiros
   - Veja o cálculo automático do valor total
   - Envie a solicitação

2. **Acompanhar Serviços**:
   - Veja todas as suas solicitações
   - Acompanhe o estado em tempo real
   - Efetue pagamentos pendentes
   - Cancele serviços se necessário

3. **Pagamentos**:
   - Escolha o método de pagamento
   - Confirme transações
   - Veja histórico completo

### Para Funcionários
1. **Processar Solicitações**:
   - Veja serviços pendentes
   - Agende novos serviços
   - Confirme pagamentos
   - Envie notificações

2. **Dashboard**:
   - Veja tarefas pendentes
   - Acompanhe serviços do dia
   - Estatísticas rápidas

### Para Gestores
1. **Gestão Completa**:
   - CRUD de veículos, motoristas e rotas
   - Atribuição de recursos
   - Controle de disponibilidade

2. **Análise Financeira**:
   - Acompanhe receitas e despesas
   - Veja lucro líquido
   - Gráficos de desempenho

3. **Relatórios**:
   - Gere relatórios detalhados
   - Exporte em HTML
   - Análise por período

## 📊 Dados de Demonstração

### Veículos
- Toyota Hiace (LD-25-34-AO) - Disponível
- Mercedes Sprinter (LD-89-56-AO) - Em Viagem
- Hyundai County (LD-12-78-AO) - Manutenção

### Rotas
- Luanda - Benguela (629 km) - Kz 8.000
- Luanda - Huambo (543 km) - Kz 7.000
- Luanda - Lobito (615 km) - Kz 7.500

### Motoristas
- Carlos Alberto (Licença A123456789)
- Pedro Santos (Licença B987654321)

## 🎨 Características de Design

### Interface
- ✨ Design moderno e profissional
- 📱 Totalmente responsivo
- 🎯 Navegação intuitiva
- 🌈 Esquema de cores corporativo

### Experiência do Utilizador
- 🚀 Carregamento rápido
- 💬 Notificações toast informativas
- 📊 Visualizações gráficas
- 🔄 Atualizações em tempo real

### Acessibilidade
- 🎨 Alto contraste
- 📝 Textos legíveis
- 🖱️ Botões grandes e clicáveis
- ⌨️ Navegação por teclado

## 🔒 Segurança
- Validação de formulários
- Controle de acesso por tipo de utilizador
- Armazenamento local seguro
- Proteção contra operações inválidas

## 🌐 Compatibilidade
- ✅ Chrome (Recomendado)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Opera

## 📱 Responsividade
O sistema é totalmente responsivo e funciona em:
- 💻 Desktop
- 📱 Tablet
- 📱 Smartphone

## 🔄 Funcionalidades Futuras
- [ ] Integração com API backend
- [ ] Autenticação JWT real
- [ ] Notificações push
- [ ] Chat em tempo real
- [ ] Geolocalização de veículos
- [ ] Aplicativo móvel
- [ ] Exportação de relatórios em PDF/Excel
- [ ] Sistema de avaliações
- [ ] Gestão de documentos
- [ ] Integração com sistemas de pagamento

## 📞 Suporte
Para suporte ou dúvidas sobre o sistema, entre em contato através dos canais oficiais da Nguame Maka.

## 📄 Licença
Este sistema foi desenvolvido para a empresa Nguame Maka. Todos os direitos reservados.

---

**Desenvolvido com ❤️ para Nguame Maka**

**Versão**: 1.0.0  
**Data**: Fevereiro 2026