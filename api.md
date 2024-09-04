## 2. Documentação da API

### Referência da API

#### Visão Geral dos Endpoints
Uma lista de todos os endpoints da API, organizada por recurso (por exemplo, `/usuarios`, `/auth`, `/produtos`).

Exemplo:
- **/auth**
  - `POST /auth/login` - Login do usuário
  - `POST /auth/register` - Registro de novo usuário
- **/usuarios**
  - `GET /usuarios/:id` - Recuperar usuário por ID
  - `PUT /usuarios/:id` - Atualizar perfil do usuário
- **/produtos**
  - `GET /produtos` - Recuperar todos os produtos
  - `POST /produtos` - Criar um novo produto

#### Detalhes dos Endpoints
Para cada endpoint, forneça:

- **Método HTTP**: Indique se a requisição é `GET`, `POST`, `PUT`, `DELETE`, etc.
- **URL**: Especifique a URL exata para o endpoint.
- **Parâmetros**: Liste e descreva os parâmetros de consulta (query), parâmetros de caminho (path) e o formato do corpo da requisição.
- **Resposta**: Forneça o formato esperado da resposta, incluindo códigos de status, cabeçalhos e exemplos de respostas.
- **Autenticação**: Indique se a autenticação é necessária e, se for, qual tipo (por exemplo, JWT, OAuth).
- **Tratamento de Erros**: Documente as possíveis respostas de erro, incluindo códigos de status e mensagens de erro.

Exemplo:

- **`POST /auth/login`**

  - **Método HTTP**: POST
  - **URL**: `/auth/login`
  - **Parâmetros**:
    - **Corpo da Requisição**:
      ```json
      {
        "email": "usuario@exemplo.com",
        "senha": "senha123"
      }
      ```
  - **Resposta**:
    - **200 OK**:
      ```json
      {
        "token": "JWT_TOKEN",
        "usuario": {
          "id": "user_id",
          "email": "usuario@exemplo.com",
          "nome_usuario": "nome_usuario"
        }
      }
      ```
    - **401 Não Autorizado**: Credenciais inválidas fornecidas.
  - **Autenticação**: Não é necessária autenticação para este endpoint.
  - **Tratamento de Erros**:
    - **400 Solicitação Inválida**: Parâmetros ausentes ou inválidos.
    - **401 Não Autorizado**: Email ou senha incorretos.

- **`GET /usuarios/:id`**

  - **Método HTTP**: GET
  - **URL**: `/usuarios/:id`
  - **Parâmetros**:
    - **Parâmetros de Caminho**:
      - `id` (string) - O ID do usuário.
  - **Resposta**:
    - **200 OK**:
      ```json
      {
        "id": "user_id",
        "email": "usuario@exemplo.com",
        "nome_usuario": "nome_usuario"
      }
      ```
    - **404 Não Encontrado**: Usuário não encontrado.
  - **Autenticação**: Requer token JWT no cabeçalho de Autorização.
  - **Tratamento de Erros**:
    - **400 Solicitação Inválida**: Formato de ID do usuário inválido.
    - **401 Não Autorizado**: Token JWT ausente ou inválido.
    - **404 Não Encontrado**: Usuário não existe.

#### Ferramentas
Considere usar ferramentas como Swagger (OpenAPI), Postman Collections ou API Blueprint para gerar e hospedar a documentação da API.

Exemplo:
- **Swagger**: Use o Swagger (OpenAPI) para criar uma documentação interativa da API que pode ser hospedada e acessada por desenvolvedores.
- **Postman**: Forneça uma coleção Postman que inclua todos os endpoints da API, facilitando o teste da API pelos desenvolvedores.
- **API Blueprint**: Considere usar o API Blueprint para uma documentação de API estruturada que pode ser facilmente compartilhada e mantida.
