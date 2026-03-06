# Cronograma Bíblico Cronológico

Aplicação web para acompanhamento de leitura bíblica com plano de 365 dias.

## Funcionalidades

- ✅ **Plano de Leitura Cronológico** - 365 dias de leituras organizadas cronologicamente
- 📖 **Bíblia Integrada** - Acesso direto às Escrituras (NVI e ACF)
- 📝 **Devocional Pessoal** - Espaço para reflexões e notas
- 📅 **Calendário Visual** - Acompanhe seu progresso mensalmente
- 💾 **Armazenamento Local** - Todos os dados salvos no navegador
- 📊 **Estatísticas de Progresso** - Veja quantas leituras completou

## Como Usar

1. Abra o arquivo `index.html` no seu navegador
2. Comece a marcar as leituras diárias como completas
3. Use o separador "A Bíblia" para ler as Escrituras
4. Guarde suas reflexões no separador "Devocional"
5. Acompanhe seu progresso no "Calendário"

## Estrutura do Projeto

```
cronograma-biblico/
├── index.html          # Página principal
├── css/
│   └── styles.css      # Estilos personalizados
├── js/
│   └── app.js          # Lógica da aplicação
└── README.md           # Este arquivo
```

## Tecnologias Utilizadas

- HTML5
- CSS3 (Tailwind CSS via CDN)
- JavaScript (Vanilla)
- LocalStorage API
- Fetch API (para carregar textos bíblicos)

## API da Bíblia

A aplicação utiliza o repositório público do GitHub com textos bíblicos em JSON:
- Nova Versão Internacional (NVI)
- Almeida Corrigida Fiel (ACF)

**Nota:** Os livros deuterocanônicos não estão disponíveis na API utilizada.

## Compatibilidade

- ✅ Chrome/Edge (Versões recentes)
- ✅ Firefox (Versões recentes)
- ✅ Safari (Versões recentes)
- ✅ Dispositivos móveis (Responsive)

## Privacidade

Todos os dados são armazenados localmente no navegador do usuário. Nenhuma informação é enviada para servidores externos.

---

**Desenvolvido com ❤️ para o estudo da Palavra de Deus**
