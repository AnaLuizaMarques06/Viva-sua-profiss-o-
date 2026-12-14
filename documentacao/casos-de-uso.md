# Diagrama de Casos de Uso — Viva Sua Profissão

## 1. Objetivo

O diagrama de casos de uso tem como objetivo representar as interações dos usuários com o site Viva Sua Profissão, identificando os atores e as principais funcionalidades do sistema.

## 2. Atores do sistema

### Visitante

Pessoa que acessa o site para conhecer a profissão de Design de Jogos, consultar informações e utilizar os recursos públicos.

### Usuário autenticado

Pessoa que realiza o login no sistema e pode utilizar as funcionalidades destinadas aos usuários autenticados, além dos recursos públicos.

## 3. Diagrama de casos de uso

```mermaid
flowchart LR

    V["👤 Visitante"]
    U["👤 Usuário autenticado"]

    subgraph Sistema["Sistema — Viva Sua Profissão"]
        A([Acessar página inicial])
        B([Consultar materiais])
        C([Consultar habilidades e mercado])
        D([Explorar carreira])
        E([Baixar e-book])
        F([Visualizar designers])
        G([Realizar login])
        H([Enviar formulário])
        I([Consultar documentação])
        J([Publicar posts])
        K([Consultar informações do projeto])
    end

    V --- A
    V --- B
    V --- C
    V --- D
    V --- E
    V --- F
    V --- G
    V --- H
    V --- I
    V --- K

    U --- J
    U -.->|Herda acesso aos recursos públicos| V

    classDef caso fill:#292038,stroke:#a78bfa,color:#ffffff
    classDef ator fill:#171717,stroke:#a78bfa,color:#ffffff

    class A,B,C,D,E,F,G,H,I,J,K caso
    class V,U ator
```

## 4. Descrição dos casos de uso

| Código | Caso de uso | Descrição |
|---|---|---|
| UC01 | Acessar página inicial | Visualizar a apresentação do site. |
| UC02 | Consultar materiais | Acessar ferramentas e recursos de Design de Jogos. |
| UC03 | Consultar habilidades e mercado | Conhecer as competências necessárias para a profissão. |
| UC04 | Explorar carreira | Consultar informações sobre oportunidades profissionais. |
| UC05 | Baixar e-book | Acessar o guia de Design de Jogos. |
| UC06 | Visualizar designers | Conhecer os conteúdos da área de Designers. |
| UC07 | Realizar login | Acessar uma conta no sistema. |
| UC08 | Enviar formulário | Preencher e enviar informações pelo site. |
| UC09 | Consultar documentação | Visualizar informações técnicas do projeto. |
| UC10 | Publicar posts | Compartilhar publicações no sistema. |
| UC11 | Consultar informações do projeto | Conhecer os objetivos do site e sua equipe. |

## 5. Regras de negócio

- Os conteúdos públicos podem ser consultados sem autenticação.
- A publicação de posts exige autenticação.
- O formulário deve permitir o preenchimento e envio das informações.
- O e-book deve estar disponível para acesso.
- A navegação deve permitir o acesso às páginas do site.

## 6. Equipe responsável

- Ana Luiza
- Lucas Eduardo
- Kíria

A elaboração inicial dos diagramas foi realizada por Lucas Eduardo. A modelagem foi revisada na etapa final do projeto para representar as funcionalidades da versão atual do site.

## 7. Considerações finais

O diagrama permite compreender as principais funcionalidades do sistema e a interação dos usuários com o site, auxiliando na documentação e na organização do projeto.
