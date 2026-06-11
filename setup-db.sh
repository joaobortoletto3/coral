#!/bin/bash
# Script para carregar o esquema do banco de dados

# Cores para output
GREEN='\033[0;32m'\nRED='\033[0;31m'\nYELLOW='\033[1;33m'\nNC='\033[0m' # No Color

echo -e \"${YELLOW}🐬 Carregando esquema do MySQL para Coral Food...${NC}\"

# Verificar se mysql está instalado
if ! command -v mysql &> /dev/null; then\n    echo -e \"${RED}❌ MySQL não está instalado ou não está no PATH${NC}\"\n    exit 1\nfi

# Pedir credenciais\necho -e \"${YELLOW}Configuração do MySQL:${NC}\"\nread -p \"Host [localhost]: \" DB_HOST\nDB_HOST=${DB_HOST:-localhost}\nread -p \"Usuário [root]: \" DB_USER\nDB_USER=${DB_USER:-root}\nread -sp \"Senha (deixe vazio se não tem): \" DB_PASSWORD\necho \"\"\n\n# Verificar conexão\necho -e \"${YELLOW}Testando conexão...${NC}\"\nmysql -h $DB_HOST -u $DB_USER -p\"$DB_PASSWORD\" -e \"SELECT 1;\" > /dev/null 2>&1\n\nif [ $? -ne 0 ]; then\n    echo -e \"${RED}❌ Erro ao conectar ao MySQL${NC}\"\n    exit 1\nfi\n\necho -e \"${GREEN}✅ Conexão OK${NC}\"\n\n# Carregar o schema\necho -e \"${YELLOW}Carregando schema...${NC}\"\nmysql -h $DB_HOST -u $DB_USER -p\"$DB_PASSWORD\" < database/schema.sql\n\nif [ $? -eq 0 ]; then\n    echo -e \"${GREEN}✅ Schema carregado com sucesso!${NC}\"\nelse\n    echo -e \"${RED}❌ Erro ao carregar schema${NC}\"\n    exit 1\nfi\n\necho -e \"${GREEN}✅ Banco de dados pronto!${NC}\"\necho -e \"${YELLOW}Configure .env.local com:${NC}\"\necho \"DB_HOST=$DB_HOST\"\necho \"DB_USER=$DB_USER\"\necho \"DB_NAME=coral_food\"
