#!/bin/bash

# ============================================
# Script de Instalação - Ferreira Pré-Moldados
# ============================================
old
# Configurações
SERVER_IP="0.0.0.0"  # Altere para o IP desejado (0.0.0.0 = todas interfaces)
SERVER_PORT="3000"   # Altere para a porta desejada

# Cores para output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Função para imprimir mensagens
print_message() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[✓]${NC} $1"
}

print_error() {
    echo -e "${RED}[✗]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[!]${NC} $1"
}

# Verificar se o script está sendo executado como root para instalações de sistema
check_root() {
    if [ "$EUID" -ne 0 ]; then
        print_warning "Este script não está sendo executado como root."
        print_warning "Algumas operações podem requerer sudo."
    fi
}

# Verificar Node.js
check_nodejs() {
    print_message "Verificando instalação do Node.js..."

    if command -v node &> /dev/null; then
        NODE_VERSION=$(node -v)
        print_success "Node.js encontrado: $NODE_VERSION"
        return 0
    else
        print_error "Node.js não encontrado!"
        return 1
    fi
}

# Instalar Node.js
install_nodejs() {
    print_message "Instalando Node.js..."

    # Detectar distribuição
    if [ -f /etc/debian_version ]; then
        # Debian/Ubuntu
        curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
        sudo apt-get install -y nodejs
    elif [ -f /etc/redhat-release ]; then
        # RedHat/CentOS/Fedora
        curl -fsSL https://rpm.nodesource.com/setup_20.x | sudo bash -
        sudo yum install -y nodejs
    else
        print_error "Distribuição não suportada. Instale Node.js manualmente."
        exit 1
    fi

    print_success "Node.js instalado com sucesso!"
}

# Instalar dependências do projeto
install_dependencies() {
    print_message "Instalando dependências do projeto..."

    if [ ! -f "package.json" ]; then
        print_error "package.json não encontrado! Execute este script na raiz do projeto."
        exit 1
    fi

    npm install

    if [ $? -eq 0 ]; then
        print_success "Dependências instaladas com sucesso!"
    else
        print_error "Erro ao instalar dependências!"
        exit 1
    fi
}

# Build do projeto
build_project() {
    print_message "Compilando o projeto..."

    npm run build

    if [ $? -eq 0 ]; then
        print_success "Projeto compilado com sucesso!"
    else
        print_error "Erro ao compilar o projeto!"
        exit 1
    fi
}

# Instalar servidor HTTP (serve)
install_serve() {
    print_message "Instalando servidor HTTP (serve)..."

    npm install -g serve

    if [ $? -eq 0 ]; then
        print_success "Servidor HTTP instalado com sucesso!"
    else
        print_error "Erro ao instalar servidor HTTP!"
        exit 1
    fi
}

# Criar serviço systemd
create_systemd_service() {
    print_message "Criando serviço systemd..."

    SERVICE_FILE="/etc/systemd/system/ferreira-premoldados.service"
    WORKING_DIR=$(pwd)

    sudo tee $SERVICE_FILE > /dev/null <<EOF
[Unit]
Description=Ferreira Pré-Moldados Website
After=network.target

[Service]
Type=simple
User=$USER
WorkingDirectory=$WORKING_DIR
ExecStart=$(which serve) -s dist -l $SERVER_PORT --host $SERVER_IP
Restart=always
RestartSec=10

[Install]
WantedBy=multi-user.target
EOF

    sudo systemctl daemon-reload
    sudo systemctl enable ferreira-premoldados.service

    print_success "Serviço systemd criado!"
}

# Configurar firewall
configure_firewall() {
    print_message "Configurando firewall..."

    if command -v ufw &> /dev/null; then
        sudo ufw allow $SERVER_PORT/tcp
        print_success "Firewall configurado (ufw)!"
    elif command -v firewall-cmd &> /dev/null; then
        sudo firewall-cmd --permanent --add-port=$SERVER_PORT/tcp
        sudo firewall-cmd --reload
        print_success "Firewall configurado (firewalld)!"
    else
        print_warning "Firewall não detectado. Configure manualmente se necessário."
    fi
}

# Iniciar serviço
start_service() {
    print_message "Iniciando serviço..."

    sudo systemctl start ferreira-premoldados.service

    if [ $? -eq 0 ]; then
        print_success "Serviço iniciado com sucesso!"
    else
        print_error "Erro ao iniciar serviço!"
        exit 1
    fi
}

# Função principal
main() {
    echo ""
    echo "============================================"
    echo "   Instalação - Ferreira Pré-Moldados"
    echo "============================================"
    echo ""
    echo "Configurações:"
    echo "  IP: $SERVER_IP"
    echo "  Porta: $SERVER_PORT"
    echo ""

    check_root

    # Verificar e instalar Node.js se necessário
    if ! check_nodejs; then
        read -p "Deseja instalar Node.js? (s/n) " -n 1 -r
        echo
        if [[ $REPLY =~ ^[Ss]$ ]]; then
            install_nodejs
        else
            print_error "Node.js é necessário. Saindo..."
            exit 1
        fi
    fi

    # Instalar dependências
    install_dependencies

    # Build do projeto
    build_project

    # Instalar servidor HTTP
    install_serve

    # Criar serviço systemd
    read -p "Deseja criar um serviço systemd? (s/n) " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Ss]$ ]]; then
        create_systemd_service
        configure_firewall
        start_service

        echo ""
        print_success "============================================"
        print_success "Instalação concluída com sucesso!"
        print_success "============================================"
        echo ""
        print_message "O site está disponível em:"
        if [ "$SERVER_IP" = "0.0.0.0" ]; then
            print_message "  http://$(hostname -I | awk '{print $1}'):$SERVER_PORT"
        else
            print_message "  http://$SERVER_IP:$SERVER_PORT"
        fi
        echo ""
        print_message "Comandos úteis:"
        echo "  - Ver status: sudo systemctl status ferreira-premoldados"
        echo "  - Parar: sudo systemctl stop ferreira-premoldados"
        echo "  - Reiniciar: sudo systemctl restart ferreira-premoldados"
        echo "  - Ver logs: sudo journalctl -u ferreira-premoldados -f"
        echo ""
    else
        echo ""
        print_success "Build concluído!"
        echo ""
        print_message "Para iniciar o servidor manualmente, execute:"
        echo "  npx serve -s dist -l $SERVER_PORT --host $SERVER_IP"
        echo ""
    fi
}

# Executar
main
