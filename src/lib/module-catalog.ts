export const MODULE_CATALOG = {
  "clients": {
    "label": "Clientes",
    "path": "/clientes",
    "title": "name",
    "date": "created_at",
    "fields": [
      {
        "key": "kind",
        "label": "Tipo de cliente",
        "locked": true,
        "type": "text"
      },
      {
        "key": "name",
        "label": "Nome / razão social",
        "locked": true,
        "type": "text"
      },
      {
        "key": "trade_name",
        "label": "Nome fantasia",
        "locked": false,
        "type": "text"
      },
      {
        "key": "document",
        "label": "CPF / CNPJ",
        "locked": false,
        "type": "text"
      },
      {
        "key": "state_registration",
        "label": "Inscrição estadual",
        "locked": false,
        "type": "text"
      },
      {
        "key": "contact_person",
        "label": "Contato",
        "locked": false,
        "type": "text"
      },
      {
        "key": "phone",
        "label": "Telefone",
        "locked": false,
        "type": "text"
      },
      {
        "key": "whatsapp",
        "label": "WhatsApp",
        "locked": false,
        "type": "text"
      },
      {
        "key": "email",
        "label": "E-mail",
        "locked": false,
        "type": "text"
      },
      {
        "key": "zip_code",
        "label": "CEP",
        "locked": false,
        "type": "text"
      },
      {
        "key": "address",
        "label": "Endereço",
        "locked": false,
        "type": "text"
      },
      {
        "key": "number",
        "label": "Número do endereço",
        "locked": true,
        "type": "text"
      },
      {
        "key": "complement",
        "label": "Complemento",
        "locked": false,
        "type": "text"
      },
      {
        "key": "district",
        "label": "Bairro",
        "locked": false,
        "type": "text"
      },
      {
        "key": "city",
        "label": "Cidade",
        "locked": false,
        "type": "text"
      },
      {
        "key": "state",
        "label": "UF",
        "locked": false,
        "type": "text"
      },
      {
        "key": "notes",
        "label": "Observações",
        "locked": false,
        "type": "text"
      }
    ],
    "columns": [
      {
        "key": "name",
        "label": "Clientes"
      },
      {
        "key": "kind",
        "label": "Tipo de cliente"
      },
      {
        "key": "trade_name",
        "label": "Nome fantasia"
      },
      {
        "key": "document",
        "label": "CPF / CNPJ"
      },
      {
        "key": "state_registration",
        "label": "Inscrição estadual"
      },
      {
        "key": "contact_person",
        "label": "Contato"
      },
      {
        "key": "phone",
        "label": "Telefone"
      },
      {
        "key": "whatsapp",
        "label": "WhatsApp"
      },
      {
        "key": "email",
        "label": "E-mail"
      },
      {
        "key": "zip_code",
        "label": "CEP"
      },
      {
        "key": "address",
        "label": "Endereço"
      },
      {
        "key": "complement",
        "label": "Complemento"
      },
      {
        "key": "district",
        "label": "Bairro"
      },
      {
        "key": "city",
        "label": "Cidade"
      },
      {
        "key": "state",
        "label": "UF"
      },
      {
        "key": "notes",
        "label": "Observações"
      }
    ],
    "sections": []
  },
  "equipment": {
    "label": "Equipamentos",
    "path": "/equipamentos",
    "title": "type",
    "date": "created_at",
    "fields": [
      {
        "key": "client_id",
        "label": "Cliente",
        "locked": true,
        "type": "text"
      },
      {
        "key": "type",
        "label": "Tipo de equipamento",
        "locked": true,
        "type": "text"
      },
      {
        "key": "brand",
        "label": "Marca",
        "locked": false,
        "type": "text"
      },
      {
        "key": "model",
        "label": "Modelo",
        "locked": false,
        "type": "text"
      },
      {
        "key": "serial_number",
        "label": "Número de série",
        "locked": false,
        "type": "text"
      },
      {
        "key": "asset_tag",
        "label": "Patrimônio / etiqueta",
        "locked": false,
        "type": "text"
      },
      {
        "key": "capacity",
        "label": "Capacidade",
        "locked": false,
        "type": "text"
      },
      {
        "key": "voltage",
        "label": "Tensão",
        "locked": false,
        "type": "text"
      },
      {
        "key": "refrigerant",
        "label": "Gás refrigerante",
        "locked": false,
        "type": "text"
      },
      {
        "key": "refrigerant_amount",
        "label": "Quantidade de gás",
        "locked": false,
        "type": "text"
      },
      {
        "key": "compressor",
        "label": "Compressor",
        "locked": false,
        "type": "text"
      },
      {
        "key": "install_location",
        "label": "Local de instalação",
        "locked": false,
        "type": "text"
      },
      {
        "key": "install_date",
        "label": "Data de instalação",
        "locked": false,
        "type": "date"
      },
      {
        "key": "condition",
        "label": "Estado de conservação",
        "locked": false,
        "type": "text"
      },
      {
        "key": "notes",
        "label": "Observações técnicas",
        "locked": false,
        "type": "text"
      }
    ],
    "columns": [
      {
        "key": "type",
        "label": "Equipamentos"
      },
      {
        "key": "clients.name",
        "label": "Cliente"
      },
      {
        "key": "brand",
        "label": "Marca"
      },
      {
        "key": "model",
        "label": "Modelo"
      },
      {
        "key": "serial_number",
        "label": "Número de série"
      },
      {
        "key": "asset_tag",
        "label": "Patrimônio / etiqueta"
      },
      {
        "key": "capacity",
        "label": "Capacidade"
      },
      {
        "key": "voltage",
        "label": "Tensão"
      },
      {
        "key": "refrigerant",
        "label": "Gás refrigerante"
      },
      {
        "key": "refrigerant_amount",
        "label": "Quantidade de gás"
      },
      {
        "key": "compressor",
        "label": "Compressor"
      },
      {
        "key": "install_location",
        "label": "Local de instalação"
      },
      {
        "key": "install_date",
        "label": "Data de instalação"
      },
      {
        "key": "condition",
        "label": "Estado de conservação"
      },
      {
        "key": "notes",
        "label": "Observações técnicas"
      }
    ],
    "sections": []
  },
  "budgets": {
    "label": "Orçamentos",
    "path": "/orcamentos",
    "title": "number",
    "date": "issue_date",
    "fields": [
      {
        "key": "client_id",
        "label": "Cliente",
        "locked": true,
        "type": "text"
      },
      {
        "key": "equipment_id",
        "label": "Equipamento",
        "locked": true,
        "type": "text"
      },
      {
        "key": "issue_date",
        "label": "Data de emissão",
        "locked": true,
        "type": "date"
      },
      {
        "key": "valid_until",
        "label": "Validade",
        "locked": false,
        "type": "text"
      },
      {
        "key": "problem_description",
        "label": "Problema relatado / escopo",
        "locked": false,
        "type": "text"
      },
      {
        "key": "discount",
        "label": "Desconto",
        "locked": false,
        "type": "number"
      },
      {
        "key": "travel_fee",
        "label": "Taxa de deslocamento",
        "locked": false,
        "type": "number"
      },
      {
        "key": "total",
        "label": "Valor total",
        "locked": true,
        "type": "number"
      },
      {
        "key": "payment_conditions",
        "label": "Condições de pagamento",
        "locked": false,
        "type": "text"
      },
      {
        "key": "deadline",
        "label": "Prazo de execução",
        "locked": false,
        "type": "text"
      },
      {
        "key": "notes",
        "label": "Observações",
        "locked": false,
        "type": "text"
      },
      {
        "key": "status",
        "label": "Status",
        "locked": true,
        "type": "text"
      }
    ],
    "columns": [
      {
        "key": "number",
        "label": "Número"
      },
      {
        "key": "clients.name",
        "label": "Cliente"
      },
      {
        "key": "issue_date",
        "label": "Data de emissão"
      },
      {
        "key": "valid_until",
        "label": "Validade"
      },
      {
        "key": "problem_description",
        "label": "Problema relatado / escopo"
      },
      {
        "key": "discount",
        "label": "Desconto"
      },
      {
        "key": "travel_fee",
        "label": "Taxa de deslocamento"
      },
      {
        "key": "total",
        "label": "Valor total"
      },
      {
        "key": "payment_conditions",
        "label": "Condições de pagamento"
      },
      {
        "key": "deadline",
        "label": "Prazo de execução"
      },
      {
        "key": "notes",
        "label": "Observações"
      },
      {
        "key": "status",
        "label": "Status"
      }
    ],
    "sections": [
      "Dados do cliente",
      "Equipamento",
      "Descrição do problema / serviço",
      "Serviços",
      "Peças e materiais",
      "Valores",
      "Condições",
      "Informações adicionais"
    ]
  },
  "work_orders": {
    "label": "Ordens de serviço",
    "path": "/ordens",
    "title": "number",
    "date": "service_date",
    "fields": [
      {
        "key": "client_id",
        "label": "Cliente",
        "locked": true,
        "type": "text"
      },
      {
        "key": "equipment_id",
        "label": "Equipamento",
        "locked": true,
        "type": "text"
      },
      {
        "key": "service_date",
        "label": "Data",
        "locked": true,
        "type": "date"
      },
      {
        "key": "service_time",
        "label": "Horário",
        "locked": false,
        "type": "text"
      },
      {
        "key": "service_type",
        "label": "Tipo de atendimento",
        "locked": false,
        "type": "text"
      },
      {
        "key": "technician_name",
        "label": "Técnico responsável",
        "locked": false,
        "type": "text"
      },
      {
        "key": "reported_problem",
        "label": "Problema relatado",
        "locked": false,
        "type": "text"
      },
      {
        "key": "diagnosis",
        "label": "Diagnóstico técnico",
        "locked": false,
        "type": "text"
      },
      {
        "key": "executed_service",
        "label": "Serviço executado",
        "locked": false,
        "type": "text"
      },
      {
        "key": "refrigerant",
        "label": "Gás utilizado",
        "locked": false,
        "type": "text"
      },
      {
        "key": "refrigerant_amount",
        "label": "Quantidade de gás",
        "locked": false,
        "type": "text"
      },
      {
        "key": "pressures",
        "label": "Pressões (alta/baixa)",
        "locked": false,
        "type": "text"
      },
      {
        "key": "compressor_current",
        "label": "Amperagem do compressor",
        "locked": false,
        "type": "text"
      },
      {
        "key": "temperatures",
        "label": "Temperaturas",
        "locked": false,
        "type": "text"
      },
      {
        "key": "tests",
        "label": "Testes realizados",
        "locked": false,
        "type": "text"
      },
      {
        "key": "other_tests",
        "label": "Outros testes",
        "locked": false,
        "type": "text"
      },
      {
        "key": "notes",
        "label": "Observações",
        "locked": false,
        "type": "text"
      },
      {
        "key": "total",
        "label": "Valor total",
        "locked": true,
        "type": "number"
      },
      {
        "key": "status",
        "label": "Status",
        "locked": true,
        "type": "text"
      }
    ],
    "columns": [
      {
        "key": "number",
        "label": "Número"
      },
      {
        "key": "clients.name",
        "label": "Cliente"
      },
      {
        "key": "service_date",
        "label": "Data"
      },
      {
        "key": "service_time",
        "label": "Horário"
      },
      {
        "key": "service_type",
        "label": "Tipo de atendimento"
      },
      {
        "key": "technician_name",
        "label": "Técnico responsável"
      },
      {
        "key": "reported_problem",
        "label": "Problema relatado"
      },
      {
        "key": "diagnosis",
        "label": "Diagnóstico técnico"
      },
      {
        "key": "executed_service",
        "label": "Serviço executado"
      },
      {
        "key": "refrigerant",
        "label": "Gás utilizado"
      },
      {
        "key": "refrigerant_amount",
        "label": "Quantidade de gás"
      },
      {
        "key": "pressures",
        "label": "Pressões (alta/baixa)"
      },
      {
        "key": "compressor_current",
        "label": "Amperagem do compressor"
      },
      {
        "key": "temperatures",
        "label": "Temperaturas"
      },
      {
        "key": "tests",
        "label": "Testes realizados"
      },
      {
        "key": "other_tests",
        "label": "Outros testes"
      },
      {
        "key": "notes",
        "label": "Observações"
      },
      {
        "key": "total",
        "label": "Valor total"
      },
      {
        "key": "status",
        "label": "Status"
      }
    ],
    "sections": [
      "Dados do cliente",
      "Atendimento",
      "Equipamento",
      "Execução",
      "Medições técnicas",
      "Peças e materiais utilizados",
      "Valores",
      "Observações",
      "Informações adicionais"
    ]
  },
  "technical_reports": {
    "label": "Laudos técnicos",
    "path": "/laudos",
    "title": "number",
    "date": "inspection_date",
    "fields": [
      {
        "key": "client_id",
        "label": "Cliente",
        "locked": true,
        "type": "text"
      },
      {
        "key": "equipment_id",
        "label": "Equipamento",
        "locked": true,
        "type": "text"
      },
      {
        "key": "inspection_date",
        "label": "Data da inspeção",
        "locked": true,
        "type": "date"
      },
      {
        "key": "location",
        "label": "Local",
        "locked": false,
        "type": "text"
      },
      {
        "key": "technician_name",
        "label": "Técnico responsável",
        "locked": false,
        "type": "text"
      },
      {
        "key": "general_condition",
        "label": "Condição geral",
        "locked": false,
        "type": "text"
      },
      {
        "key": "compressor",
        "label": "Compressor",
        "locked": false,
        "type": "text"
      },
      {
        "key": "condenser",
        "label": "Condensador",
        "locked": false,
        "type": "text"
      },
      {
        "key": "evaporator",
        "label": "Evaporador",
        "locked": false,
        "type": "text"
      },
      {
        "key": "fans",
        "label": "Ventiladores",
        "locked": false,
        "type": "text"
      },
      {
        "key": "controller",
        "label": "Controlador",
        "locked": false,
        "type": "text"
      },
      {
        "key": "sensors",
        "label": "Sensores",
        "locked": false,
        "type": "text"
      },
      {
        "key": "thermostat",
        "label": "Termostato",
        "locked": false,
        "type": "text"
      },
      {
        "key": "electrical_system",
        "label": "Sistema elétrico",
        "locked": false,
        "type": "text"
      },
      {
        "key": "piping",
        "label": "Tubulação",
        "locked": false,
        "type": "text"
      },
      {
        "key": "insulation",
        "label": "Isolamento",
        "locked": false,
        "type": "text"
      },
      {
        "key": "drain",
        "label": "Dreno",
        "locked": false,
        "type": "text"
      },
      {
        "key": "defrost_system",
        "label": "Sistema de degelo",
        "locked": false,
        "type": "text"
      },
      {
        "key": "refrigerant_leak",
        "label": "Vazamento de gás",
        "locked": false,
        "type": "text"
      },
      {
        "key": "pressures",
        "label": "Pressões",
        "locked": false,
        "type": "text"
      },
      {
        "key": "temperatures",
        "label": "Temperaturas",
        "locked": false,
        "type": "text"
      },
      {
        "key": "current_reading",
        "label": "Amperagem",
        "locked": false,
        "type": "text"
      },
      {
        "key": "voltage",
        "label": "Tensão",
        "locked": false,
        "type": "text"
      },
      {
        "key": "refrigerant_state",
        "label": "Estado do gás",
        "locked": false,
        "type": "text"
      },
      {
        "key": "diagnosis",
        "label": "Diagnóstico",
        "locked": false,
        "type": "text"
      },
      {
        "key": "probable_cause",
        "label": "Causa provável",
        "locked": false,
        "type": "text"
      },
      {
        "key": "recommendation",
        "label": "Recomendação técnica",
        "locked": false,
        "type": "text"
      },
      {
        "key": "recommended_service",
        "label": "Serviço recomendado",
        "locked": false,
        "type": "text"
      }
    ],
    "columns": [
      {
        "key": "number",
        "label": "Número"
      },
      {
        "key": "clients.name",
        "label": "Cliente"
      },
      {
        "key": "inspection_date",
        "label": "Data da inspeção"
      },
      {
        "key": "location",
        "label": "Local"
      },
      {
        "key": "technician_name",
        "label": "Técnico responsável"
      },
      {
        "key": "general_condition",
        "label": "Condição geral"
      },
      {
        "key": "compressor",
        "label": "Compressor"
      },
      {
        "key": "condenser",
        "label": "Condensador"
      },
      {
        "key": "evaporator",
        "label": "Evaporador"
      },
      {
        "key": "fans",
        "label": "Ventiladores"
      },
      {
        "key": "controller",
        "label": "Controlador"
      },
      {
        "key": "sensors",
        "label": "Sensores"
      },
      {
        "key": "thermostat",
        "label": "Termostato"
      },
      {
        "key": "electrical_system",
        "label": "Sistema elétrico"
      },
      {
        "key": "piping",
        "label": "Tubulação"
      },
      {
        "key": "insulation",
        "label": "Isolamento"
      },
      {
        "key": "drain",
        "label": "Dreno"
      },
      {
        "key": "defrost_system",
        "label": "Sistema de degelo"
      },
      {
        "key": "refrigerant_leak",
        "label": "Vazamento de gás"
      },
      {
        "key": "pressures",
        "label": "Pressões"
      },
      {
        "key": "temperatures",
        "label": "Temperaturas"
      },
      {
        "key": "current_reading",
        "label": "Amperagem"
      },
      {
        "key": "voltage",
        "label": "Tensão"
      },
      {
        "key": "refrigerant_state",
        "label": "Estado do gás"
      },
      {
        "key": "diagnosis",
        "label": "Diagnóstico"
      },
      {
        "key": "probable_cause",
        "label": "Causa provável"
      },
      {
        "key": "recommendation",
        "label": "Recomendação técnica"
      },
      {
        "key": "recommended_service",
        "label": "Serviço recomendado"
      }
    ],
    "sections": [
      "Dados do cliente",
      "Informações adicionais do cliente",
      "Identificação",
      "Inspeção técnica",
      "Medições",
      "Conclusão técnica",
      "Informações adicionais"
    ]
  },
  "warranties": {
    "label": "Garantias",
    "path": "/garantias",
    "title": "number",
    "date": "start_date",
    "fields": [
      {
        "key": "client_id",
        "label": "Cliente",
        "locked": true,
        "type": "text"
      },
      {
        "key": "equipment_id",
        "label": "Equipamento",
        "locked": true,
        "type": "text"
      },
      {
        "key": "work_order_id",
        "label": "Ordem de serviço",
        "locked": true,
        "type": "text"
      },
      {
        "key": "service_performed",
        "label": "Serviço realizado",
        "locked": false,
        "type": "text"
      },
      {
        "key": "parts_used",
        "label": "Peças utilizadas",
        "locked": false,
        "type": "text"
      },
      {
        "key": "service_date",
        "label": "Data do serviço",
        "locked": true,
        "type": "date"
      },
      {
        "key": "start_date",
        "label": "Início da garantia",
        "locked": true,
        "type": "date"
      },
      {
        "key": "days",
        "label": "Prazo (dias)",
        "locked": true,
        "type": "number"
      },
      {
        "key": "conditions",
        "label": "Condições da garantia",
        "locked": false,
        "type": "text"
      },
      {
        "key": "exclusions",
        "label": "Exclusões",
        "locked": false,
        "type": "text"
      },
      {
        "key": "notes",
        "label": "Observações",
        "locked": false,
        "type": "text"
      }
    ],
    "columns": [
      {
        "key": "number",
        "label": "Número"
      },
      {
        "key": "clients.name",
        "label": "Cliente"
      },
      {
        "key": "work_order_id",
        "label": "Ordem de serviço"
      },
      {
        "key": "service_performed",
        "label": "Serviço realizado"
      },
      {
        "key": "parts_used",
        "label": "Peças utilizadas"
      },
      {
        "key": "service_date",
        "label": "Data do serviço"
      },
      {
        "key": "start_date",
        "label": "Início da garantia"
      },
      {
        "key": "days",
        "label": "Prazo (dias)"
      },
      {
        "key": "conditions",
        "label": "Condições da garantia"
      },
      {
        "key": "exclusions",
        "label": "Exclusões"
      },
      {
        "key": "notes",
        "label": "Observações"
      }
    ],
    "sections": [
      "Beneficiário",
      "Serviço garantido",
      "Condições da garantia",
      "Informações adicionais"
    ]
  },
  "appointments": {
    "label": "Agenda",
    "path": "/agenda",
    "title": "title",
    "date": "scheduled_at",
    "fields": [
      {
        "key": "client_id",
        "label": "Cliente",
        "locked": true,
        "type": "text"
      },
      {
        "key": "equipment_id",
        "label": "Equipamento",
        "locked": true,
        "type": "text"
      },
      {
        "key": "contact_name",
        "label": "Nome do contato",
        "locked": true,
        "type": "text"
      },
      {
        "key": "contact_phone",
        "label": "Telefone do contato",
        "locked": true,
        "type": "text"
      },
      {
        "key": "title",
        "label": "Título",
        "locked": true,
        "type": "text"
      },
      {
        "key": "technician_name",
        "label": "Técnico",
        "locked": false,
        "type": "text"
      },
      {
        "key": "date",
        "label": "Data",
        "locked": true,
        "type": "date"
      },
      {
        "key": "time",
        "label": "Horário",
        "locked": true,
        "type": "text"
      },
      {
        "key": "duration_minutes",
        "label": "Duração (minutos)",
        "locked": false,
        "type": "number"
      },
      {
        "key": "status",
        "label": "Status",
        "locked": true,
        "type": "text"
      },
      {
        "key": "cep",
        "label": "CEP",
        "locked": false,
        "type": "text"
      },
      {
        "key": "number",
        "label": "Número do endereço",
        "locked": true,
        "type": "text"
      },
      {
        "key": "district",
        "label": "Bairro",
        "locked": false,
        "type": "text"
      },
      {
        "key": "city",
        "label": "Cidade",
        "locked": false,
        "type": "text"
      },
      {
        "key": "state",
        "label": "UF",
        "locked": false,
        "type": "text"
      },
      {
        "key": "complement",
        "label": "Complemento",
        "locked": false,
        "type": "text"
      },
      {
        "key": "address",
        "label": "Endereço do atendimento",
        "locked": false,
        "type": "text"
      },
      {
        "key": "reported_problem",
        "label": "Problema relatado",
        "locked": false,
        "type": "text"
      },
      {
        "key": "notes",
        "label": "Observações",
        "locked": false,
        "type": "text"
      }
    ],
    "columns": [
      {
        "key": "title",
        "label": "Agenda"
      },
      {
        "key": "clients.name",
        "label": "Cliente"
      },
      {
        "key": "scheduled_at",
        "label": "Data e horário"
      },
      {
        "key": "technician_name",
        "label": "Técnico"
      },
      {
        "key": "duration_minutes",
        "label": "Duração (minutos)"
      },
      {
        "key": "status",
        "label": "Status"
      },
      {
        "key": "cep",
        "label": "CEP"
      },
      {
        "key": "district",
        "label": "Bairro"
      },
      {
        "key": "city",
        "label": "Cidade"
      },
      {
        "key": "state",
        "label": "UF"
      },
      {
        "key": "complement",
        "label": "Complemento"
      },
      {
        "key": "address",
        "label": "Endereço do atendimento"
      },
      {
        "key": "reported_problem",
        "label": "Problema relatado"
      },
      {
        "key": "notes",
        "label": "Observações"
      }
    ],
    "sections": []
  },
  "services": {
    "label": "Serviços",
    "path": "/servicos",
    "title": "name",
    "date": "created_at",
    "fields": [
      {
        "key": "name",
        "label": "Nome do serviço",
        "locked": true,
        "type": "text"
      },
      {
        "key": "category",
        "label": "Categoria",
        "locked": true,
        "type": "text"
      },
      {
        "key": "description",
        "label": "Descrição",
        "locked": false,
        "type": "text"
      },
      {
        "key": "labor_price",
        "label": "Valor da mão de obra (R$)",
        "locked": false,
        "type": "number"
      },
      {
        "key": "estimated_time",
        "label": "Tempo estimado",
        "locked": false,
        "type": "text"
      },
      {
        "key": "notes",
        "label": "Observações",
        "locked": false,
        "type": "text"
      },
      {
        "key": "active",
        "label": "Serviço ativo",
        "locked": true,
        "type": "text"
      }
    ],
    "columns": [
      {
        "key": "name",
        "label": "Serviços"
      },
      {
        "key": "category",
        "label": "Categoria"
      },
      {
        "key": "description",
        "label": "Descrição"
      },
      {
        "key": "labor_price",
        "label": "Valor da mão de obra (R$)"
      },
      {
        "key": "estimated_time",
        "label": "Tempo estimado"
      },
      {
        "key": "notes",
        "label": "Observações"
      },
      {
        "key": "active",
        "label": "Serviço ativo"
      }
    ],
    "sections": []
  },
  "products": {
    "label": "Estoque",
    "path": "/estoque",
    "title": "name",
    "date": "created_at",
    "fields": [
      {
        "key": "name",
        "label": "Nome",
        "locked": true,
        "type": "text"
      },
      {
        "key": "code",
        "label": "Código",
        "locked": false,
        "type": "text"
      },
      {
        "key": "category",
        "label": "Categoria",
        "locked": true,
        "type": "text"
      },
      {
        "key": "unit",
        "label": "Unidade",
        "locked": true,
        "type": "text"
      },
      {
        "key": "stock",
        "label": "Estoque atual",
        "locked": true,
        "type": "number"
      },
      {
        "key": "min_stock",
        "label": "Estoque mínimo",
        "locked": true,
        "type": "number"
      },
      {
        "key": "cost",
        "label": "Custo (R$)",
        "locked": true,
        "type": "number"
      },
      {
        "key": "price",
        "label": "Preço de venda (R$)",
        "locked": true,
        "type": "number"
      },
      {
        "key": "supplier",
        "label": "Fornecedor",
        "locked": false,
        "type": "text"
      }
    ],
    "columns": [
      {
        "key": "name",
        "label": "Estoque"
      },
      {
        "key": "code",
        "label": "Código"
      },
      {
        "key": "category",
        "label": "Categoria"
      },
      {
        "key": "unit",
        "label": "Unidade"
      },
      {
        "key": "stock",
        "label": "Estoque atual"
      },
      {
        "key": "min_stock",
        "label": "Estoque mínimo"
      },
      {
        "key": "cost",
        "label": "Custo (R$)"
      },
      {
        "key": "price",
        "label": "Preço de venda (R$)"
      },
      {
        "key": "supplier",
        "label": "Fornecedor"
      }
    ],
    "sections": []
  },
  "payments": {
    "label": "Financeiro",
    "path": "/financeiro",
    "title": "description",
    "date": "due_date",
    "fields": [
      {
        "key": "client_id",
        "label": "Cliente",
        "locked": true,
        "type": "text"
      },
      {
        "key": "work_order_id",
        "label": "Ordem de serviço",
        "locked": true,
        "type": "text"
      },
      {
        "key": "description",
        "label": "Descrição",
        "locked": false,
        "type": "text"
      },
      {
        "key": "amount",
        "label": "Valor (R$)",
        "locked": true,
        "type": "number"
      },
      {
        "key": "due_date",
        "label": "Vencimento",
        "locked": true,
        "type": "date"
      },
      {
        "key": "method",
        "label": "Forma de pagamento",
        "locked": false,
        "type": "text"
      },
      {
        "key": "installments",
        "label": "Parcelas",
        "locked": false,
        "type": "number"
      },
      {
        "key": "status",
        "label": "Status",
        "locked": true,
        "type": "text"
      },
      {
        "key": "notes",
        "label": "Observações",
        "locked": false,
        "type": "text"
      }
    ],
    "columns": [
      {
        "key": "description",
        "label": "Financeiro"
      },
      {
        "key": "clients.name",
        "label": "Cliente"
      },
      {
        "key": "work_order_id",
        "label": "Ordem de serviço"
      },
      {
        "key": "amount",
        "label": "Valor (R$)"
      },
      {
        "key": "due_date",
        "label": "Vencimento"
      },
      {
        "key": "method",
        "label": "Forma de pagamento"
      },
      {
        "key": "installments",
        "label": "Parcelas"
      },
      {
        "key": "status",
        "label": "Status"
      },
      {
        "key": "notes",
        "label": "Observações"
      }
    ],
    "sections": []
  }
} as const;
export type BusinessModule = keyof typeof MODULE_CATALOG;
export type NativeField = { readonly key: string; readonly label: string; readonly locked: boolean; readonly type: string };
export function moduleFromPath(path: string): BusinessModule | null { return (Object.keys(MODULE_CATALOG) as BusinessModule[]).find(key => path === MODULE_CATALOG[key].path || path.startsWith(`${MODULE_CATALOG[key].path}/`)) ?? null; }
