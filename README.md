# monttec-site

Site institucional da MonTTec Soluções em TI, com frontend em React (build estático) e backend em PHP, compatível com Hostinger Premium.

Stack:
- Frontend: React + Vite → build estático (dist/)
- Backend: PHP 8 + MySQL (API simples)

Estrutura mínima:
/
├── frontend/   # React
├── api/        # PHP
├── README.md
└── .gitignore

Deploy (Hostinger):
- Build frontend local: npm run build → dist/
- Copiar dist/ para public_html/
- Copiar conteúdo de api/ para public_html/api/

Regra de ouro:
- Nada de Node em produção — apenas HTML, CSS, JS e PHP. Build local → upload
