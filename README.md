# SkinPoint

## Descrição
O **Skin Point** é uma plataforma web responsiva, projetada para permitir que os usuários negociem skins de jogos de forma segura e eficiente. Integrada com o sistema de autenticação OAuth da Steam, a plataforma permite que os usuários façam login utilizando suas contas Steam, acessem seus inventários—atualmente focados em itens do jogo Counter-Strike 2—e selecionem os itens que desejam vender. As transações são realizadas por meio de um BOT automatizado, garantindo que os usuários recebam o valor de mercado atual em dólares. Os fundos são creditados na carteira do usuário dentro da plataforma, podendo ser usados para adquirir outras skins diretamente no Skin Point.

## Tecnologia (Tech Stack)
### Frontend:
- **JavaScript**: Linguagem de programação principal para a construção da interface.
- **React.js**: Utilizado para criar uma interface de usuário dinâmica e responsiva.
- **TailwindCSS**: Framework CSS para estilização, escolhida pela sua flexibilidade e facilidade de uso com React.
- **PostCSS**: Ferramenta de transformação de CSS que facilita o uso de TailwindCSS.

### Backend:
- **JavaScript**: Linguagem utilizada para o desenvolvimento do lado do servidor.
- **Node.js**: Ambiente de execução JavaScript server-side, escolhido pela sua performance e escalabilidade.
- **Express.js**: Framework minimalista para Node.js, utilizado para criar a API RESTful.
- **Pacotes Steam**: Ferramentas integradas para interagir com a Steam API, essencial para a autenticação e operações com inventário.
- **OAuth**: Protocolo utilizado para a autenticação segura dos usuários via Steam.
- **Cors**: Middleware para permitir o acesso a recursos entre diferentes domínios, garantindo a segurança das requisições.

## Instruções do Projeto

### Estrutura do Projeto
Abaixo está uma visão geral da estrutura de diretórios do projeto:


### Como Rodar a Aplicação

#### Pré-requisitos:
- **Node.js** instalado (versão 14.x ou superior).
- **npm** ou **yarn** instalado.


### Páginas

## Início (home)
Landing page inicial onde os usuários não autenticados caem, mostrando algumas informações, quantas skins cadastradas, quantos usuários e etc.

## Trocar
Página para trocar itens, o usuário seleciona quais itens ele vai querer colocar a venda e quanto isso vai gerar de dinheiro pra ele. No canto direito terá os itens já ofertados para que ele possa escolher

## Mercado
Página para selecionar os itens e coloca-los a venda.

## FAQ
Dúvidas frequentes e como solucionar

## Perfil
Dados do usuário


### 
